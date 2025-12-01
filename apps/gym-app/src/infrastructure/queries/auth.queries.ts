export const queriesAuth = {
	login: `select * from tbl_gm_users where username = $1`,
	getAllUsers: `
		select
			user_id,
			username,
			email,
			role
		from tbl_gm_users
	`,
	createUser: `
		INSERT INTO tbl_gm_users(username, password, role)
		values($1, $2, $3)
		returning *
	`,
	updateUser: `
		UPDATE tbl_gm_users
		SET username = COALESCE($1, username),
			password = COALESCE($2, password),
			role = COALESCE($3, role),
			updated_at = CURRENT_TIMESTAMP
		WHERE user_id = $4
		returning *
	`,
	permissionList: `
		select
			json_agg(
				p.*
			) permissions
		from tbl_gm_users u
		left join tbl_gm_roles r on r.name = u.role
		left join tbl_gm_roles_permission rp using(role_id)
		left join tbl_gm_permissions p using(permission_id)
		where u.user_id = $1
	`,
	getUserSessions: `
		select
			us.*,
			u.username
		from tbl_gm_user_sessions us
		join tbl_gm_users u using(user_id)
		where user_id = $1
	`,
	removeSession: `
		delete from tbl_gm_user_sessions
		where user_session_id = $1
	`,
	deleteAccount: `
		delete from tbl_gm_users
		where user_id = $1
	`,
	changePassword: `
		update tbl_gm_users
		set password = $1
		where user_id = $2
	`,
}
