"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Chip,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useLoginSessionStore } from "../../_states/view-login-sessions.state"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { authConsumer } from "@/application/client/auth.client"
import { useMemo } from "react"
import { UserSession } from "@/domain/entities/auth"

const SessionCard = ({ session }: { session: UserSession }) => {
	const tSettings = useTranslations(langNamespace.settings)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: () => authConsumer.removeSession(session.id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [queryKeys.userSessions] })
		},
	})

	return (
		<div className="bg-white rounded-lg p-2">
			<h4 className="font-semibold">
				{session.userAgent ?? tSettings("security.noUserAgent")}
			</h4>
			<Chip color="warning">{session.sessionType}</Chip>
			<p className="text-neutral-500">{session.username}</p>
			<div className="flex items-center justify-end">
				<Button
					variant="flat"
					color="secondary"
					startContent={<Icons.Misc.Logout />}
					onPress={() => mut.mutate()}
					isDisabled={mut.isPending}
				>
					{t("close")}
				</Button>
			</div>
		</div>
	)
}

const EmptySession = () => {
	const tSettings = useTranslations(langNamespace.settings)

	return (
		<div className="flex-1 flex flex-col items-center justify-center text-neutral-500 font-semibold gap-1">
			<Icons.Misc.NoData className="size-20" />
			<p>{tSettings("security.noActiveSessions")}</p>
		</div>
	)
}

export default function LoginSessionModal() {
	const { update, show } = useLoginSessionStore(state => state)
	const tSettings = useTranslations(langNamespace.settings)
	const t = useTranslations()

	const QSessions = useQuery({
		queryKey: [queryKeys.userSessions],
		queryFn: () => authConsumer.getUserSessions(""),
		enabled: show,
	})

	const sessions = useMemo(() => QSessions.data || [], [QSessions.data])

	const isSessionEmpty = sessions.length === 0

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Key />
					{tSettings("security.login")}
				</ModalHeader>
				<ModalBody>
					<div className="h-[300px] bg-neutral-100 rounded-lg p-2 flex flex-col overflow-y-auto gap-2">
						{isSessionEmpty && <EmptySession />}
						{!isSessionEmpty &&
							sessions.map(session => (
								<SessionCard key={session.id} session={session} />
							))}
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
