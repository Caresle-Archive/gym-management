"use client"
import { clientConsumer } from "@/application/client/client.client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import { Client } from "@/domain/entities/client"
import { clientValidator } from "@/domain/validators/client.validator"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import { addToast, Button } from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import z from "zod"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const Title = () => {
	const tClients = useTranslations(langNamespace.clients)
	const { item } = useClientStore(state => state)
	const isEdit = item?.id && item?.id?.length > 0 && !item?.id?.includes("temp")
	const title = isEdit ? tClients("formTitleEdit") : tClients("formTitle")

	return (
		<h2 className="text-xl font-semibold dark:text-neutral-100">{title}</h2>
	)
}

export default function ClientFormHeader() {
	const t = useTranslations()
	const { closeModal, update } = useClientStore.getState()
	const queryClient = useQueryClient()

	const { emit: emitRefreshClients, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async (item: Client) => {
			if (item.id?.includes("temp")) {
				return clientConsumer.create(item)
			}
			return clientConsumer.update(item)
		},
		onSuccess: (clientCreated: Client | null) => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.clients],
			})
			emitRefreshClients(SOCKET_EVENTS.CLIENTS.REFRESH_CLIENTS, {
				data: clientCreated,
				eventName: SOCKET_EVENTS.CLIENTS.REFRESH_CLIENTS,
				dispatcherId: socket?.id,
				type: SocketEventType.ADD_OR_UPDATE,
			})
			closeModal()
		},
	})

	const onCloseForm = () => {
		closeModal()
	}

	const onSaveForm = () => {
		const body = useClientStore.getState().item ?? { id: "" }

		const validated = clientValidator.safeParse(body)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			addToast({
				title: t("validationError"),
				color: "danger",
				timeout: 900,
			})
			update({ errors })
			return
		}

		const id = body!.id ?? `temp-${Date.now()}`
		mut.mutate({ ...validated.data, id })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<Title />
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}
