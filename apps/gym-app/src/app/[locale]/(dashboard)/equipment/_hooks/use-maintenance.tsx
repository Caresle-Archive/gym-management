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
	equipmentId: string
	setEquipmentId: (id: string) => void
}

const MaintenanceContext = createContext<MaintenanceContextProps>({
	view: MaintenanceView.none,
	setView: () => {},
	equipmentId: "",
	setEquipmentId: () => {},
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
	const [equipmentId, setEquipmentId] = useState<string>("")

	const value: MaintenanceContextProps = {
		view,
		setView,
		equipmentId,
		setEquipmentId,
	}

	return <MaintenanceContext value={value}>{children}</MaintenanceContext>
}
