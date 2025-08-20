import { Equipment } from "@/domain/entities/equipment"
import { create } from "zustand"

type State = {
	show: boolean
	item: Equipment | null
	errors: Partial<Record<keyof Omit<Equipment, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<State>) => void
	openModal: (item?: Equipment) => void
	closeModal: () => void
	setItem: (item: Equipment) => void
}

type EquipmentState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useEquipmentStore = create<EquipmentState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	closeModal: () => set({ show: false, errors: {} }),
	openModal: item =>
		set({ show: true, item: item || initialState.item, errors: {} }),
	setItem: item => set({ item }),
}))
