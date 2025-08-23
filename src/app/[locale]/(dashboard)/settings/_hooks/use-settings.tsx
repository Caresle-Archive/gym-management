"use client"

import { settingsConsumer } from "@/application/services/settings.service"
import { queryKeys } from "@/constants/queryKeys"
import { Settings } from "@/domain/entities/settings"
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { createContext, useContext, useMemo } from "react"

export interface SettingsContext {
	settings: Settings
	QSettings: UseQueryResult<Settings>
}

const SettingsContext = createContext<SettingsContext>({
	settings: {} as Settings,
	QSettings: {} as UseQueryResult<Settings>,
})

export const useSettings = () => useContext(SettingsContext)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
	const QSettings = useQuery({
		queryKey: [queryKeys.settings],
		queryFn: async () => settingsConsumer.getAll(),
	})

	const settings = useMemo(
		() => QSettings.data ?? ({} as Settings),
		[QSettings.data],
	)

	const value: SettingsContext = {
		settings,
		QSettings,
	}

	return <SettingsContext value={value}>{children}</SettingsContext>
}
