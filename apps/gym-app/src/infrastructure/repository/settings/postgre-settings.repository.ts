import { MediaShare } from "@/domain/entities/media-share"
import {
	Settings,
	SettingsProfile,
	SettingsNotifications,
	SettingsPreferences,
} from "@/domain/entities/settings"
import { SettingNotFoundError } from "@/domain/errors/general/setting-not-found.error"
import { UnauthenticatedUserError } from "@/domain/errors/general/unauthenticated-user.error"
import { AuthRepository } from "@/domain/repositories/auth.repository"
import { SettingsRepository } from "@/domain/repositories/settings.repository"
import { MediaShareMapper } from "@/infrastructure/mappers/media-share.mapper"
import { SettingsMapper } from "@/infrastructure/mappers/settings.mapper"
import { queriesSettings } from "@/infrastructure/queries/settings.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreSettingsRepository implements SettingsRepository {
	constructor(private authRepository: AuthRepository) {}

	private async getAuthenticatedUserId(): Promise<string> {
		const token = await this.authRepository.getTokenData()
		if (!token) throw new UnauthenticatedUserError()
		return token.id
	}

	async getAll(): Promise<Settings> {
		try {
			const userId = await this.getAuthenticatedUserId()

			const row = (
				await pgQuery(queriesSettings.getSettingsByUserId, [userId])
			)?.[0]

			if (!row) throw new SettingNotFoundError()

			return SettingsMapper.fromRecord(row)
		} catch (error) {
			console.error("Error fetching settings:", error)
			return {} as Settings
		}
	}

	async updateProfile(settingsProfile: SettingsProfile): Promise<Settings> {
		try {
			const userId = await this.getAuthenticatedUserId()

			await pgQuery(queriesSettings.updateProfileByUserId, [
				settingsProfile.name,
				settingsProfile.email,
				// settingsProfile.phone,
				userId,
			])

			return this.getAll()
		} catch (error) {
			console.error("Error updating profile:", error)
			return {} as Settings
		}
	}

	async updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings> {
		try {
			const userId = await this.getAuthenticatedUserId()

			await pgQuery(queriesSettings.updateNotificationsByUserId, [
				settingsNotifications.emailUpdates,
				settingsNotifications.pushNotifications,
				settingsNotifications.weeklyReport,
				settingsNotifications.paymentAlerts,
				userId,
			])

			return this.getAll()
		} catch (error) {
			console.error("Error updating notifications:", error)
			return {} as Settings
		}
	}

	async updatePreferences(
		settingsPreferences: SettingsPreferences,
	): Promise<Settings> {
		try {
			await pgQuery(queriesSettings.updatePreferences, [
				settingsPreferences.currency,
				settingsPreferences.timezone,
			])

			return this.getAll()
		} catch (error) {
			console.error("Error updating preferences:", error)
			return {} as Settings
		}
	}

	async deleteAccount(): Promise<boolean> {
		throw new Error("Method not implemented. Used the AuthRepository instead.")
	}

	async updateSharingOptions(
		sharingOptions: MediaShare[],
	): Promise<MediaShare[]> {
		try {
			for (const option of sharingOptions) {
				await pgQuery(queriesSettings.updateMediaSharingOption, [
					option.name,
					option.enabled,
					option.options,
					option.id,
				])
			}

			return this.getSharingOptions()
		} catch (error) {
			console.error("Error updating sharing options:", error)
			return [] as MediaShare[]
		}
	}

	async getSharingOptions(): Promise<MediaShare[]> {
		try {
			const rows = await pgQuery(queriesSettings.getMediaSharingOptions)

			if (!rows) return []

			return rows.map(row => MediaShareMapper.fromRecord(row))
		} catch (error) {
			console.error("Error fetching sharing options:", error)
			return [] as MediaShare[]
		}
	}
}
