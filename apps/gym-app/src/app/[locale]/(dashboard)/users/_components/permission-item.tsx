import { Permission } from "@/domain/entities/roles"
import { Chip, Switch } from "@heroui/react"

interface PermissionItemProps {
	permission: Permission
	onToggle?: (permission: Permission, enabled: boolean) => void
	isSelected?: boolean
	isEditable?: boolean
}

export default function PermissionItem({
	permission,
	onToggle,
	isSelected = false,
	isEditable = true,
}: PermissionItemProps) {
	const variant = {
		get: "primary",
		post: "success",
		put: "warning",
		delete: "danger",
	}

	const variantKey = (variant[
		permission.actionType?.toLowerCase() as keyof typeof variant
	] || "default") as "primary" | "success" | "warning" | "danger" | "default"

	return (
		<div className="bg-white dark:bg-neutral-800 rounded-lg p-2 flex items-center justify-between transition-all ring-0 hover:ring-2 hover:ring-primary-300 dark:hover:ring-primary-600 cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/20">
			<div className="flex items-center gap-2 dark:text-neutral-100">
				<Chip color={variantKey} variant="flat" className="uppercase">
					{permission.actionType}
				</Chip>
				<div>{permission.name}</div>
			</div>
			{isEditable && (
				<Switch
					isSelected={isSelected}
					onChange={e => {
						if (!onToggle) return
						onToggle(permission, e.target.checked)
					}}
				/>
			)}
		</div>
	)
}
