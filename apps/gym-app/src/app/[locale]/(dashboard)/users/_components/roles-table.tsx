import DataTable from "@/components/table/data-table"
import { useColumnsRoles } from "../columns-roles"
import { useUserSection } from "../_hook/use-user-section"

export default function RolesTable() {
	const { roles } = useUserSection()
	const columns = useColumnsRoles()

	return <DataTable columns={columns} data={roles} />
}
