export const queriesSubscriptionsHistory = {
	getHistoryByClientId: `
        select
            s.*
        from tbl_gm_translog_subscriptions s
        join tbl_gm_clients c
            on c.name = s.client_name
        where c.client_id = $1
    `,
}
