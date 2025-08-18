"use client"
import {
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
	useReactTable,
} from "@tanstack/react-table"
import React from "react"

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[]
	data: TData[]
}

export default function DataTable<TData, TValue>({
	columns,
	data,
}: DataTableProps<TData, TValue>) {
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
	})

	const pages = table.getPageCount()

	return (
		<Table aria-label="Table">
			<TableHeader columns={table.getHeaderGroups()[0].headers}>
				{header => (
					<TableColumn key={header.id}>
						{flexRender(header.column.columnDef.header, header.getContext())}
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
	)
}
