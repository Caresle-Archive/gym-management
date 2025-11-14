import { MediaShare } from "@/domain/entities/media-share"
import { create } from "zustand"

type State = {
	show: boolean
	item: MediaShare | null
	errors: Partial<Record<keyof Omit<MediaShare, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<SharingMediaState>) => void
	openModal: (item?: MediaShare) => void
	closeModal: () => void
	setItem: (item: Partial<MediaShare>) => void
}

type SharingMediaState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useSharingMediaStore = create<SharingMediaState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	openModal: item =>
		set({ show: true, item: item || initialState.item, errors: {} }),
	closeModal: () => set({ show: false, errors: {}, item: null }),
	setItem: item =>
		set(state => ({
			item: { ...(state.item || {}), ...item } as MediaShare,
		})),
}))
