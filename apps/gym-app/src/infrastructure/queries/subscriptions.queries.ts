export const queriesSubscriptions = {
	getAll: `SELECT * FROM v_gm_subscriptions order by subscription_id`,
	getAllByClientId: `SELECT * FROM v_gm_subscriptions WHERE client_id = $1 order by subscription_id`,
	getById: `SELECT * FROM v_gm_subscriptions WHERE subscription_id = $1`,
	create: `
        insert into tbl_gm_subscriptions (
            client_id,
            membership_id,
            status,
            start_date,
            end_date,
            auto_renew,
            price_specified,
            currency_specified
        )
        values ($1, $2, $3, $4, $5, $6, $7, $8)
        returning *
    `,
	update: `
        update tbl_gm_subscriptions
        set
            client_id = $1,
            membership_id = $2,
            status = $3,
            start_date = $4,
            end_date = $5,
            auto_renew = $6
        where subscription_id = $7
        returning *
    `,
	delete: `delete from tbl_gm_subscriptions where subscription_id = $1`,
}
