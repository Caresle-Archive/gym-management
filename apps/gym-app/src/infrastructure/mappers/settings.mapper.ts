import { DEFAULT_CURRENCY } from "@/constants/currencies"
import { DEFAULT_LANGUAGE } from "@/constants/langNamespace"
import { Settings } from "@/domain/entities/settings"

export class SettingsMapper {
	static fromRecord(record: Record<string, any>): Settings {
		return {
			currency: record.currency ?? DEFAULT_CURRENCY.symbol,
			timezone: record.timezone,
			language: record.language ?? DEFAULT_LANGUAGE,
			email: record.email,
			name: record.name,
			phone: record.phone,
			emailUpdates: record.is_email_enabled,
			pushNotifications: record.is_push_notifications_enabled,
			weeklyReport: record.is_weekly_report_enabled,
			paymentAlerts: record.is_payment_alert_enabled,
		}
	}
}
