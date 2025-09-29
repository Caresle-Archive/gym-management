import { EquipmentCategory } from "@/domain/entities/equipment"
import { create } from "zustand"

type State = {
	show: boolean
	item: EquipmentCategory
	errors: Partial<Record<keyof Omit<EquipmentCategory, "id">, string[]>>
}

type Actions = {
	reset: () => void
	update: (data: Partial<EquipmentCategoryState>) => void
	openModal: (item?: EquipmentCategory) => void
	closeModal: () => void
	setItem: (item: EquipmentCategory) => void
}

type EquipmentCategoryState = State & Actions

const initialState: State = {
	item: { id: "", name: "" },
	show: false,
	errors: {},
}

export const useEquipmentCategoryStore = create<EquipmentCategoryState>(
	set => ({
		...initialState,
		update: data => set({ ...data }),
		openModal: item =>
			set({ show: true, item: item || initialState.item, errors: {} }),
		closeModal: () => set({ show: false, errors: {} }),
		setItem: item => set({ item }),
		reset: () =>
			set({
				...initialState,
			}),
	}),
)
