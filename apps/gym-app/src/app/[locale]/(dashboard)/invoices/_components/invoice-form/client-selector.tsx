import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Client } from "@/domain/entities/client"
import { Autocomplete, AutocompleteItem } from "@heroui/react"
import { useTranslations } from "next-intl"
import React, { useMemo } from "react"
import { useInvoiceStore } from "../../_states/invoice.state"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { clientConsumer } from "@/application/client/client.client"

export default function ClientSelector() {
	const t = useTranslations(langNamespace.invoices)
	const { item, setItem } = useInvoiceStore(state => state)

	const QClients = useQuery({
		queryKey: [queryKeys.clients],
		queryFn: () => clientConsumer.getAll(),
	})

	const clients = useMemo(() => QClients.data ?? [], [QClients.data])

	return (
		<Autocomplete
			placeholder="Select a client"
			items={clients}
			aria-label="Client Selector"
			label={t("form.client")}
			startContent={<Icons.Misc.Users />}
			selectedKey={item?.clientId ?? ""}
			onSelectionChange={key => {
				const selectedClient = clients.find(client => client.id === key)
				if (selectedClient) {
					setItem({
						clientId: selectedClient.id,
						clientName: selectedClient.name,
					})
				}
			}}
		>
			{client => (
				<AutocompleteItem key={client.id}>{client.name}</AutocompleteItem>
			)}
		</Autocomplete>
	)
}
