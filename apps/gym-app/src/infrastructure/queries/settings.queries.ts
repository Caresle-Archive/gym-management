export const queriesSettings = {
	getSettingsByUserId: `
        select
            default_currency currency,
            timezone,
            u.language,
            u.is_email_enabled,
            u.is_push_notifications_enabled,
            u.is_weekly_report_enabled,
            u.is_payment_alert_enabled,
            'email' email,
            usr.username name,
            'phone' phone
            -- notifications
        FROM tbl_gm_settings s
        left join tbl_gm_settings_user u on u.user_id = $1
        left join tbl_gm_users usr using(user_id)
        where s.setting_id = 1;
    `,
	updateNotificationsByUserId: `
        update tbl_gm_settings_user
        set is_email_enabled = $1,
            is_push_notifications_enabled = $2,
            is_weekly_report_enabled = $3,
            is_payment_alert_enabled = $4
        where user_id = $5;
    `,
	updatePreferences: `
        update tbl_gm_settings
        set default_currency = $1,
            timezone = $2
        where setting_id = 1;
    `,
}
