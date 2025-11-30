"use client"

import { authConsumer } from "@/application/client/auth.client"
import { rolesConsumer } from "@/application/client/roles.client"
import { queryKeys } from "@/constants/queryKeys"
import { User } from "@/domain/entities/auth"
import { Role } from "@/domain/entities/roles"
import { useQuery } from "@tanstack/react-query"
import { createContext, useContext } from "react"

interface UseUserSectionProps {
	users: User[]
	roles: Role[]
}

const UserSectionContext = createContext<UseUserSectionProps>({
	users: [],
	roles: [],
})

export const useUserSection = () => {
	return useContext(UserSectionContext)
}

export const UserSectionProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const QUsers = useQuery({
		queryKey: [queryKeys.users],
		queryFn: () => authConsumer.getAllUsers(),
	})

	const users = QUsers.data ?? []

	const QRoles = useQuery({
		queryKey: [queryKeys.roles],
		queryFn: () => rolesConsumer.getAllRoles(),
	})

	const roles = QRoles.data ?? []

	const value: UseUserSectionProps = {
		users,
		roles,
	}

	return <UserSectionContext value={value}>{children}</UserSectionContext>
}
