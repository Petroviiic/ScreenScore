package main

import (
	"errors"
	"fmt"
	"log"
	"net/http"
	"regexp"

	"github.com/Petroviiic/ScreenScore/internal/storage"
	"github.com/go-chi/chi/v5"
)

func isValidString(code string, maxlen int) bool {
	var alphaNumeric = regexp.MustCompile(`^[a-zA-Z0-9]+$`)
	return len(code) >= 3 && len(code) <= maxlen && alphaNumeric.MatchString(code)
}

type GroupData struct {
	Name       string `json:"name"`
	InviteCode string `json:"invite_code"`
}

// CreateGroup godoc
// @Summary      Create new group
// @Description  Creates a new group and returns invite code
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        groupName  path      string  true  "Group name (URL parameter)"
// @Success      201        {object}  GroupData
// @Failure      400        {object}  map[string]string "Group name malformed"
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/create/{groupName} [post]
func (app *Application) CreateGroup(w http.ResponseWriter, r *http.Request) {
	userID := GetUserFromContext(r)

	groupName := chi.URLParam(r, "groupName")

	if !isValidString(groupName, app.config.maxGroupNameLen) {
		app.badRequestResponse(w, r, fmt.Errorf("group name malformed"))
		return
	}

	inviteCode, err := app.storage.GroupStorage.CreateGroup(r.Context(), groupName, userID)

	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}

	group := &GroupData{
		Name:       groupName,
		InviteCode: inviteCode,
	}
	if err := jsonResponse(w, http.StatusCreated, group); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

// JoinGroup godoc
// @Summary      Join group
// @Description  Joins a group and returns group id
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        inviteCode  path      string  true  "Invite code (URL parameter)"
// @Success      200		{object}  string
// @Failure      400        {object}  map[string]string "Invite code malformed"
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/join/{inviteCode} [post]
func (app *Application) JoinGroup(w http.ResponseWriter, r *http.Request) {
	userId := GetUserFromContext(r)

	inviteCode := chi.URLParam(r, "inviteCode")

	if !isValidString(inviteCode, 10) {
		app.badRequestResponse(w, r, fmt.Errorf("invite code malformed"))
		return
	}
	groupId, err := app.storage.GroupStorage.JoinGroup(r.Context(), userId, inviteCode)

	if err != nil {
		if errors.Is(err, storage.ERROR_DUPLICATE_KEY_VALUE) {
			app.badRequestResponse(w, r, err)
			return
		}
		app.internalServerErrorJson(w, r, err)
		return
	}
	if err := jsonResponse(w, http.StatusOK, groupId); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

// LeaveGroup godoc
// @Summary      Leave group
// @Description  Leaves a group
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        groupId  path      string  true  "Group id (URL parameter)"
// @Success      200
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/leave/{groupId}	[post]
func (app *Application) LeaveGroup(w http.ResponseWriter, r *http.Request) {
	userId := GetUserFromContext(r)

	groupId := chi.URLParam(r, "groupId")

	err := app.storage.GroupStorage.LeaveGroup(r.Context(), userId, groupId)

	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
	if err := jsonResponse(w, http.StatusOK, nil); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

type KickUserPayload struct {
	UserToKickID int64  `json:"user_to_kick_id" validate:"required"`
	GroupID      string `json:"group_id" validate:"required"`
}

// KickUser godoc
// @Summary      Kick user
// @Description  Only admins can kick other members
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        payload  body      KickUserPayload  true  "Payload with user to kick and group id"
// @Success      200      "User successfully kicked from the group"
// @Failure      400      {object}  map[string]string "Invalid request payload or cannot kick yourself"
// @Failure      403      {object}  map[string]string "Forbidden - User is not an admin of this group"
// @Failure      404      {object}  map[string]string "User with given id is not a member of the group"
// @Failure      500      {object}  map[string]string "Internal server error""
// @Router       /groups/kick [post]
func (app *Application) KickUser(w http.ResponseWriter, r *http.Request) {
	var payload KickUserPayload
	if err := readJson(w, r, &payload); err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	ctx := r.Context()
	userID := GetUserFromContext(r)

	if payload.UserToKickID == userID {
		app.badRequestResponse(w, r, fmt.Errorf("cannot kick yourself, use leave group instead"))
		return
	}

	isAdmin, err := app.storage.GroupStorage.CheckIfAdmin(ctx, userID, payload.GroupID)
	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
	if !isAdmin {
		log.Printf("user %d is not an admin of group %s", userID, payload.GroupID)
		app.forbiddenResponse(w, r)
		return
	}

	if err := app.storage.GroupStorage.KickUser(ctx, payload.UserToKickID, payload.GroupID); err != nil {
		if errors.Is(err, storage.ERR_NOT_GROUP_MEMBER) {
			app.notFoundResponse(w, r, err)
			return
		}
		app.internalServerErrorJson(w, r, err)
		return
	}
	if err := jsonResponse(w, http.StatusOK, nil); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

// GetUserGroups godoc
// @Summary      Retrieves groups the user is a member of
// @Tags         groups
// @Security     BearerAuth
// @Produce      json
// @Success      200
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/get_user_groups	[get]
func (app *Application) GetUserGroups(w http.ResponseWriter, r *http.Request) {
	userID := GetUserFromContext(r)

	groups, err := app.storage.GroupStorage.GetUserGroups(r.Context(), userID)

	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}

	if err := jsonResponse(w, http.StatusOK, groups); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

// GetGroupMembers godoc
// @Summary      Retrieves group members
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        groupId  path      string  true  "Group id (URL parameter)"
// @Success      200
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/get_group_members/{groupId}	[post]
func (app *Application) GetGroupMembers(w http.ResponseWriter, r *http.Request) {
	groupId := chi.URLParam(r, "groupId")

	groups, err := app.storage.GroupStorage.GetGroupMembers(r.Context(), groupId)

	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}

	if err := jsonResponse(w, http.StatusOK, groups); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}

type GroupGoalPayload struct {
	Goal    float64 `json:"goal"`
	GroupID string  `json:"group_id"`
}

// SetGroupGoal godoc
// @Summary      Set group goal
// @Tags         groups
// @Security     BearerAuth
// @Accept       json
// @Produce      json
// @Param        payload  body      GroupGoalPayload  true  "Payload with new group goal"
// @Success      200
// @Failure      403        {object}  map[string]string "User with given id is not a member of the group"
// @Failure      500        {object}  map[string]string "Internal server error"
// @Router       /groups/set_group_goal	[post]
func (app *Application) SetGroupGoal(w http.ResponseWriter, r *http.Request) {
	var payload GroupGoalPayload
	if err := readJson(w, r, &payload); err != nil {
		app.badRequestResponse(w, r, err)
		return
	}
	userID := GetUserFromContext(r)
	ctx := r.Context()

	isAdmin, err := app.storage.GroupStorage.CheckIfAdmin(ctx, userID, payload.GroupID)
	if err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
	if !isAdmin {
		log.Printf("user %d is not an admin of group %s", userID, payload.GroupID)
		app.forbiddenResponse(w, r)
		return
	}

	if payload.Goal > 4 {
		app.badRequestResponse(w, r, fmt.Errorf("new goal has to be lower than 4 hours"))
		return
	}
	if err := app.storage.GroupStorage.SetGroupGoal(ctx, payload.Goal, payload.GroupID); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}

	if err := jsonResponse(w, http.StatusOK, nil); err != nil {
		app.internalServerErrorJson(w, r, err)
		return
	}
}
