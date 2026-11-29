package storage

import (
	"context"
	"database/sql"
	"fmt"
	"math/rand"
	"time"

	"github.com/lib/pq"
)

type GroupStorage struct {
	db *sql.DB
}

type GroupRole string

type Group struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	InviteCode string `json:"invite_code"`
	CreatedAt  string `json:"created_at"`
}

const (
	RoleAdmin  GroupRole = "admin"
	RoleMember GroupRole = "member"
)

type GroupMember struct {
	GroupId  string    `json:"group_id"`
	UserID   int64     `json:"user_id"`
	Username string    `json:"username"`
	Role     GroupRole `json:"role"`
}

func (g *GroupStorage) CheckIfMember(ctx context.Context, userId int64, groupId string) bool {
	query := `	SELECT EXISTS (
					SELECT 1 FROM group_members 
					WHERE group_id = $1 AND user_id = $2
				);
			`
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	isMember := false
	err := g.db.QueryRowContext(
		ctx,
		query,
		groupId,
		userId,
	).Scan(
		&isMember,
	)

	if err != nil {
		fmt.Println(err)
		return false
	}
	return isMember
}

func (g *GroupStorage) CheckIfAdmin(ctx context.Context, userId int64, groupId string) (bool, error) {
	query := `
		SELECT EXISTS(
			SELECT 1
			FROM group_members
			WHERE group_id = $1 AND user_id = $2 AND role = $3
		);
	`
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	var isAdmin bool
	err := g.db.QueryRowContext(
		ctx,
		query,
		groupId,
		userId,
		RoleAdmin,
	).Scan(&isAdmin)

	if err != nil {
		return false, err
	}
	return isAdmin, nil
}

func RandomInviteCode(desiredLen int) string {
	b := make([]byte, desiredLen)
	for i := range b {
		b[i] = letterBytes[rand.Intn(len(letterBytes))]
	}
	return string(b)
}
func (g *GroupStorage) CreateGroup(ctx context.Context, groupName string, userId int64) (string, error) {
	inviteCode := RandomInviteCode(10)

	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	err := NewTx(ctx, g.db, func(tx *sql.Tx) error {
		query := `
					INSERT INTO groups (name, invite_code) VALUES ($1, $2) RETURNING id;
				`
		var groupID string

		err := tx.QueryRowContext(
			ctx,
			query,
			groupName,
			inviteCode,
		).Scan(&groupID)

		if err != nil {
			return err
		}

		addAdminQuery := `
			INSERT INTO group_members (group_id, user_id, role)
			VALUES ($1, $2, $3);
		`
		_, err = tx.ExecContext(ctx, addAdminQuery, groupID, userId, RoleAdmin)
		if err != nil {
			return err
		}

		return nil
	})
	if err != nil {
		return "", err
	}
	return inviteCode, nil
}

func (g *GroupStorage) JoinGroup(ctx context.Context, userId int64, inviteCode string) (string, error) {
	query := `
		INSERT INTO group_members (group_id, user_id) SELECT id, $1 FROM groups WHERE invite_code = $2 RETURNING group_id;
	`

	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	var groupId string
	err := g.db.QueryRowContext(
		ctx,
		query,
		userId,
		inviteCode,
	).Scan(
		&groupId,
	)
	if err != nil {
		if pqErr, ok := err.(*pq.Error); ok {
			if pqErr.Code == "23505" {
				return "", ERROR_DUPLICATE_KEY_VALUE
			}
		}
		return "", err
	}
	return groupId, err
}

func (g *GroupStorage) LeaveGroup(ctx context.Context, userId int64, groupId string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	return NewTx(ctx, g.db, func(tx *sql.Tx) error {
		var role GroupRole
		deleteQuery := `
			DELETE FROM group_members
			WHERE group_id = $1 AND user_id = $2
			RETURNING role;
		`
		err := tx.QueryRowContext(
			ctx,
			deleteQuery,
			groupId,
			userId,
		).Scan(&role)

		if err != nil {
			return err
		}

		if role != RoleAdmin {
			return nil
		}

		var otherAdminsCount int
		countAdminsQuery := `
			SELECT COUNT(*)
			FROM group_members
			WHERE group_id = $1 AND role = $2;
		`
		if err := tx.QueryRowContext(
			ctx,
			countAdminsQuery,
			groupId,
			RoleAdmin,
		).Scan(&otherAdminsCount); err != nil {
			return err
		}

		if otherAdminsCount > 0 {
			return nil
		}

		promoteQuery := `
			UPDATE group_members
			SET role = $1
			WHERE user_id = (
				SELECT user_id
				FROM group_members
				WHERE group_id = $2
				ORDER BY joined_at ASC
				LIMIT 1
			) AND group_id = $2;
		`
		res, err := tx.ExecContext(
			ctx,
			promoteQuery,
			RoleAdmin,
			groupId,
		)
		if err != nil {
			return err
		}

		rowsAffected, err := res.RowsAffected()
		if err != nil {
			return err
		}

		if rowsAffected == 0 {
			deleteEmptyGroupQuery := `DELETE FROM groups WHERE id = $1;`

			_, err = tx.ExecContext(
				ctx,
				deleteEmptyGroupQuery,
				groupId,
			)
			return err
		}

		return nil
	})
}

func (g *GroupStorage) KickUser(ctx context.Context, userId int64, groupId string) error {
	query := `
		DELETE FROM group_members
		WHERE user_id = $1 AND group_id = $2;
	`
	res, err := g.db.ExecContext(
		ctx,
		query,
		userId,
		groupId,
	)
	if err != nil {
		return err
	}

	rows, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if rows == 0 {
		return ERR_NOT_GROUP_MEMBER
	}

	return nil
}

func (g *GroupStorage) GetGroupMembersExclusive(ctx context.Context, groupId string, excludeId int64) ([]int, error) {
	query := `
				SELECT user_id FROM group_members
				WHERE group_id = $1 AND user_id != $2;
				`
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	rows, err := g.db.QueryContext(
		ctx,
		query,
		groupId,
		excludeId,
	)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var ids []int
	for rows.Next() {
		var id int
		err := rows.Scan(
			&id,
		)
		if err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}

	return ids, nil

}

func (g *GroupStorage) GetGroupMembers(ctx context.Context, groupID string) ([]*GroupMember, error) {
	query := `
				SELECT group_id, user_id, username, role
				FROM group_members gm
				JOIN users u ON gm.user_id = u.id
				WHERE group_id = $1;
				`
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	rows, err := g.db.QueryContext(
		ctx,
		query,
		groupID,
	)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var members []*GroupMember
	for rows.Next() {
		member := &GroupMember{}
		err := rows.Scan(
			&member.GroupId,
			&member.UserID,
			&member.Username,
			&member.Role,
		)
		if err != nil {
			return nil, err
		}
		members = append(members, member)
	}

	return members, nil
}

func (g *GroupStorage) GetUserGroups(ctx context.Context, userID int64) ([]*Group, error) {
	query := `
			SELECT g.id, g.name, g.invite_code, g.created_at FROM group_members AS gm
			JOIN groups AS g ON g.id = gm.group_id
			WHERE gm.user_id = $1;	
	`

	rows, err := g.db.QueryContext(
		ctx,
		query,
		userID,
	)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var groups []*Group
	for rows.Next() {
		group := &Group{}
		err := rows.Scan(
			&group.ID,
			&group.Name,
			&group.InviteCode,
			&group.CreatedAt,
		)
		if err != nil {
			return nil, err
		}
		groups = append(groups, group)
	}

	return groups, nil
}

func (s *GroupStorage) SetGroupGoal(ctx context.Context, goal float64, groupID string) error {
	query := `
		UPDATE groups SET group_goal = $1 WHERE id = $2;
	`

	_, err := s.db.ExecContext(
		ctx,
		query,
		goal,
		groupID,
	)

	if err != nil {
		return err
	}

	return nil
}
