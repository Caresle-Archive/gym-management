import { EquipmentCategory } from "@/domain/entities/equipment"
import { create } from "zustand"

interface EquipmentCategoryDeleteState {
	show: boolean
	item: EquipmentCategory
	update: (data: Partial<EquipmentCategoryDeleteState>) => void
	closeModal: () => void
}

export const useEquipmentCategoryDeleteStore =
	create<EquipmentCategoryDeleteState>(set => ({
		show: false,
		item: { id: "", name: "" },
		update: data => set({ ...data }),
		closeModal: () => set({ show: false, item: { id: "", name: "" } }),
	}))
