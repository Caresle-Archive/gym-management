import DataTable from "@/components/table/data-table"
import { useColumnsUsers } from "../columns"
import { User } from "@/domain/entities/auth"

const users: User[] = [
	{
		id: "1",
		username: "John Doe",
		role: "Admin",
		createdAt: new Date(),
		updatedAt: new Date(),
	},
]

export default function UsersTable() {
	const columns = useColumnsUsers()

	return <DataTable columns={columns} data={users} />
}
