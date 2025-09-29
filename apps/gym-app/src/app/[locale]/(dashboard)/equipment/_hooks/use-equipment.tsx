"use client"

import { equipmentConsumer } from "@/application/client/equipment.client"
import { queryKeys } from "@/constants/queryKeys"
import { Equipment } from "@/domain/entities/equipment"
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { createContext, useContext, useMemo, useState } from "react"

interface EquipmentContextProps {
	operational: number
	underMaintenance: number
	outOfService: number
	QEquipment: UseQueryResult<Equipment[], unknown>
	equipment: Equipment[]
}

const EquipmentContext = createContext<EquipmentContextProps>({
	operational: 0,
	underMaintenance: 0,
	outOfService: 0,
	QEquipment: {} as UseQueryResult<Equipment[], unknown>,
	equipment: [],
})

export const useEquipment = () => useContext(EquipmentContext)

export const EquipmentProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const QEquipment = useQuery({
		queryKey: [queryKeys.equipment],
		queryFn: () => equipmentConsumer.getAll(),
	})

	const equipment = useMemo(() => QEquipment.data ?? [], [QEquipment.data])

	const value: EquipmentContextProps = {
		operational: 0,
		underMaintenance: 0,
		outOfService: 0,
		QEquipment,
		equipment,
	}

	return <EquipmentContext value={value}>{children}</EquipmentContext>
}
