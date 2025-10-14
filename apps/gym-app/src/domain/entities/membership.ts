export interface Membership {
	id: string
	name: string
	price: number
	currency: string
	description: MembershipDescription[] | null
}

/**
 * This interface represents the description of a membership.
 *
 * The idea is to have multiple properties for have clear and granular descriptions for the differents memberships.
 */

export interface MembershipDescription {
	text: string
}
