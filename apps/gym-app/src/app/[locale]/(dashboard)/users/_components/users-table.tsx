import DataTable from "@/components/table/data-table"
import { useColumnsUsers } from "../columns"
import { useUserSection } from "../_hook/use-user-section"

export default function UsersTable() {
	const columns = useColumnsUsers()
	const { users } = useUserSection()

	return <DataTable columns={columns} data={users} />
}
