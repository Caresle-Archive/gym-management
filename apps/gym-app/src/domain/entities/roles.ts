export enum PermissionActionType {
	GET = "GET",
	POST = "POST",
	PUT = "PUT",
	DELETE = "DELETE",
}

export interface Role {
	id: string
	name: string
	active: boolean
	permissions: Permission[]
}

export interface Permission {
	id: string
	name: string
	actionType: PermissionActionType
}
