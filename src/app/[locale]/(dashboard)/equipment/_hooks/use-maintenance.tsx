"use client"

import { createContext, useContext, useState } from "react"

export enum MaintenanceView {
	none,
	schedule,
	log,
	report,
	history,
}

interface MaintenanceContextProps {
	view: MaintenanceView
	setView: (view: MaintenanceView) => void
}

const MaintenanceContext = createContext<MaintenanceContextProps>({
	view: MaintenanceView.none,
	setView: () => {},
})

export const useMaintenance = () => useContext(MaintenanceContext)

/**
 * Provider for the differents sections of the maintenance form to see what is the current view
 * and to change the view.
 * @returns
 */
export const MaintenanceProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const [view, setView] = useState<MaintenanceView>(MaintenanceView.none)

	const value: MaintenanceContextProps = { view, setView }

	return <MaintenanceContext value={value}>{children}</MaintenanceContext>
}
