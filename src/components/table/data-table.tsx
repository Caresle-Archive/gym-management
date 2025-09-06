"use client"
import {
	Button,
	Select,
	SelectItem,
	Table,
	TableBody,
	TableCell,
	TableColumn,
	TableHeader,
	TableRow,
} from "@heroui/react"
import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	getPaginationRowModel,
	PaginationState,
	useReactTable,
} from "@tanstack/react-table"
import React, { useState } from "react"
import Icons from "../icons"

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[]
	data: TData[]
}

export default function DataTable<TData, TValue>({
	columns,
	data,
}: DataTableProps<TData, TValue>) {
	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: 10,
	})

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		onPaginationChange: setPagination,
		state: {
			pagination,
		},
	})

	return (
		<div className="flex flex-col h-full">
			<div className="flex-1 overflow-y-auto">
				<Table aria-label="Table">
					<TableHeader columns={table.getHeaderGroups()[0].headers}>
						{header => (
							<TableColumn key={header.id}>
								{flexRender(
									header.column.columnDef.header,
									header.getContext(),
								)}
							</TableColumn>
						)}
					</TableHeader>
					<TableBody items={table.getRowModel().rows} emptyContent="No data">
						{row => (
							<TableRow key={row.id}>
								{row.getVisibleCells().map(cell => (
									<TableCell key={cell.id}>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</TableCell>
								))}
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			{/* Pagination */}
			<div className="p-2 flex items-center gap-2 justify-end">
				<Button
					isIconOnly
					onPress={() => table.setPageIndex(0)}
					isDisabled={!table.getCanPreviousPage()}
				>
					<Icons.Actions.FirstPage />
				</Button>
				<Button
					isIconOnly
					onPress={() => table.previousPage()}
					isDisabled={!table.getCanPreviousPage()}
				>
					<Icons.Actions.PaginationLeft />
				</Button>
				<Button isIconOnly disabled>
					{table.getState().pagination.pageIndex + 1}
				</Button>
				<Button
					isIconOnly
					onPress={() => table.nextPage()}
					isDisabled={!table.getCanNextPage()}
				>
					<Icons.Actions.PaginationRight />
				</Button>
				<Button
					isIconOnly
					onPress={() => table.setPageIndex(table.getPageCount() - 1)}
					isDisabled={!table.getCanNextPage()}
				>
					<Icons.Actions.LastPage />
				</Button>
				<Select
					aria-label="Select page size"
					placeholder="10"
					selectedKeys={[pagination.pageSize.toString()]}
					className="w-[128px]"
					onSelectionChange={keys => {
						const selected = Array.from(keys)[0]
						if (selected) table.setPageSize(Number(selected))
					}}
				>
					<SelectItem key={"10"}>10</SelectItem>
					<SelectItem key={"20"}>20</SelectItem>
					<SelectItem key={"30"}>30</SelectItem>
					<SelectItem key={"40"}>40</SelectItem>
				</Select>
			</div>
		</div>
	)
}
