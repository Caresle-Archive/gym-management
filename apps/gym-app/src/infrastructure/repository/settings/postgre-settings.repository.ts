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
}
