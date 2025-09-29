import { Equipment } from "@/domain/entities/equipment"
import { create } from "zustand"

interface EquipmentMaintenanceState {
	show: boolean
	item: Equipment | null
	update: (data: Partial<EquipmentMaintenanceState>) => void
}

export const useEquipmentMaintenanceStore = create<EquipmentMaintenanceState>(
	set => ({
		show: false,
		item: null,
		update: data => set({ ...data }),
	}),
)
