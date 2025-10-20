export const queriesDashboard = {
	getRecentActivity: `
        select * from tbl_gm_actions_log
        order by stamp desc
        limit 30
    `,
}
