import { create } from "zustand"

interface EquipmentState {
	show: boolean
	update: (data: Partial<EquipmentState>) => void
}

export const useEquipmentStore = create<EquipmentState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
