export const queriesRoles = {
	getAllRoles: `
        select
            *
        from v_gm_roles
    `,
	getRoleById: `
        select
            *
        from v_gm_roles
        where role_id = $1
    `,
	createRole: `
        call p_create_update_role(null, $1, $2);
    `,
	updateRole: `
        call p_create_update_role($1, $2, $3);
    `,
	deleteRole: `
        delete from tbl_gm_roles
        where role_id = $1
    `,
}
