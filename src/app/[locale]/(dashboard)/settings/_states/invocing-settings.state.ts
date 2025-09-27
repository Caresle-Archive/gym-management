import { Template } from "@/domain/entities/template"
import { create } from "zustand"

type State = {
	show: boolean
	item: Template | null
	errors: Partial<Record<keyof Omit<Template, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<InvoicingSettingsState>) => void
	openModal: (item?: Template) => void
	closeModal: () => void
	setItem: (item: Partial<Template>) => void
}

type InvoicingSettingsState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useInvocingSettingsStore = create<InvoicingSettingsState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	openModal: item =>
		set({ show: true, item: item || initialState.item, errors: {} }),
	closeModal: () => set({ show: false, errors: {}, item: null }),
	setItem: item =>
		set(state => ({
			item: { ...(state.item || {}), ...item } as Template,
		})),
}))
