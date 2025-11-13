export interface MediaShare {
	id: string
	name: string
	enabled: boolean
	options: MediaShareEmailOptions | MediaSharePhoneOptions
}

export interface MediaShareEmailOptions {}

export interface MediaSharePhoneOptions {}
