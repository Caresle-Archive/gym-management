export const queriesMemberships = {
	getAll: `select * from tbl_gm_memberships order by membership_id`,
	getById: `select * from tbl_gm_memberships where membership_id = $1`,
	create: `
        insert into tbl_gm_memberships (name, price, currency, description)
        values ($1, $2, $3, $4)
        returning *
    `,
	update: `
        update tbl_gm_memberships
        set name = COALESCE($1, name),
            price = COALESCE($2, price),
            currency = COALESCE($3, currency),
            description = COALESCE($4, description)
        where membership_id = $5
        returning *
    `,
	delete: `
        delete from tbl_gm_memberships where membership_id = $1
    `,
}
