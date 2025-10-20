export const queriesDashboard = {
	getRecentActivity: `
        select * from tbl_gm_actions_log
        order by stamp desc
        limit 30
    `,
	dashboardCards: `
        with members as (
            select COUNT(*) total_members from tbl_gm_clients
            where status <> 'inactive'
        ), subscriptions as (
            select COUNT(*) total_subscriptions from tbl_gm_subscriptions
            where status = 'active'
        ), revenue as (
            select 
                coalesce(SUM(coalesce(price, 0)), 0) monthly_revenue
            from tbl_gm_translog_payments
            where 
                payment_status = 'paid'
                and extract(month from current_timestamp) = extract(month from payment_date)
                and extract(year from current_timestamp) = extract(year from payment_date)
        )
        select * from members, subscriptions, revenue
    `,
	upcomingPayments: `        
        select
            p.translog_payment_id,
            p.price,
            json_agg(c.*) client
        from tbl_gm_translog_payments p
        left join tbl_gm_clients c on c.name = p.client_name
        where 
            p.payment_date
                between current_timestamp and current_timestamp + interval '30 days'
        group by p.translog_payment_id
        order by p.payment_date asc
    `,
}
