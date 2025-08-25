export const queriesMemberships = {
	getAll: `select * from tbl_gm_memberships order by membership_id`,
	getById: `select * from tbl_gm_memberships where membership_id = $1`,
	create: `
        insert into tbl_gm_memberships (name, price, currency)
        values ($1, 0, 'USD')
        returning *
    `,
	update: `
        update tbl_gm_memberships
        set name = COALESCE($1, name)
        where membership_id = $2
        returning *
    `,
	delete: `
        delete from tbl_gm_memberships where membership_id = $1
    `,
}
