import { Equipment } from "@/domain/entities/equipment"
import { create } from "zustand"

interface EquipmentDeleteState {
	show: boolean
	item: Equipment | null
	update: (data: Partial<EquipmentDeleteState>) => void
}

export const useEquipmentDeleteStore = create<EquipmentDeleteState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
