export const queriesClients = {
	getAll: `select * from tbl_gm_clients order by client_id`,
	getById: `select * from tbl_gm_clients where client_id = $1`,
	create: `
        insert into tbl_gm_clients (name, email, phone, join_date, status)
        values ($1, $2, $3, $4, $5)
        returning *
    `,
	update: `
        update tbl_gm_clients
        set name = COALESCE($1, name),
            email = COALESCE($2, email),
            phone = COALESCE($3, phone),
            join_date = COALESCE($4, join_date),
            status = COALESCE($5, status)
        where client_id = $6
        returning *
    `,
	delete: `
        delete from tbl_gm_clients where client_id = $1
    `,
}
