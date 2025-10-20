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
}
