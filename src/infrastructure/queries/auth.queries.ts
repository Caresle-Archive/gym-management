export const queriesAuth = {
	login: `select * from tbl_gm_users where username = $1`,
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
}
