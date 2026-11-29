ALTER TABLE group_members
ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'member'
CONSTRAINT check_group_member_role CHECK (role IN ('admin', 'member'));
