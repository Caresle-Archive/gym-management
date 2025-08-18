import { create } from "zustand"

interface EquipmentDeleteState {
	show: boolean
	update: (data: Partial<EquipmentDeleteState>) => void
}

export const useEquipmentDeleteStore = create<EquipmentDeleteState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
