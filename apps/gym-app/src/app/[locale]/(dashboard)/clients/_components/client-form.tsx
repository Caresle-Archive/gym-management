"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import {
	Autocomplete,
	AutocompleteItem,
	Input,
	Select,
	SelectItem,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React, { useMemo } from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import moment from "moment"
import ClientFormHeader from "./client-form/client-form-header"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { membershipConsumer } from "@/application/client/membership.client"

const FormContent = () => {
	const t = useTranslations(langNamespace.clients)
	const { item, setItem, errors } = useClientStore(state => state)

	const isInvalid = Object.keys(errors).length > 0

	const QMemberships = useQuery({
		queryKey: [queryKeys.memberships],
		queryFn: () => membershipConsumer.getAll(),
	})

	const memberships = useMemo(() => QMemberships.data || [], [QMemberships])
	const hasMembershipsAvailable = memberships.length > 0

	const PlanInformation = () => {
		return (
			<>
				<h4 className="font-semibold">{t("membershipInformation")}</h4>
				<Autocomplete
					errorMessage={errors.membership?.[0]}
					isInvalid={isInvalid && !!errors.membership?.length}
					placeholder="None"
					isDisabled={!hasMembershipsAvailable}
					items={memberships}
					aria-label="Membership Selector"
					label={t("form.membership")}
					startContent={<Icons.Misc.Card />}
					selectedKey={item?.membership?.id ?? ""}
					onSelectionChange={e => {
						setItem({
							...item,
							membership: memberships.find(item => item.id === e),
						})
					}}
				>
					{membership => (
						<AutocompleteItem key={membership.id}>
							{membership.name}
						</AutocompleteItem>
					)}
				</Autocomplete>
			</>
		)
	}

	return (
		<div className="flex flex-col gap-2">
			<Input
				isRequired
				errorMessage={errors.name?.[0]}
				isInvalid={isInvalid && !!errors.name?.length}
				placeholder="John Doe"
				label={t("form.name")}
				startContent={<Icons.Misc.Users />}
				value={item?.name ?? ""}
				onChange={e => setItem({ ...item, name: e.target.value })}
			/>
			<h4 className="font-semibold">{t("contactInformation")}</h4>
			<Input
				errorMessage={errors.email?.[0]}
				isInvalid={isInvalid && !!errors.email?.length}
				placeholder="test@example.com"
				label={t("form.email")}
				startContent={<Icons.Misc.Inbox />}
				value={item?.email ?? ""}
				onChange={e => setItem({ ...item, email: e.target.value })}
			/>
			<Input
				errorMessage={errors.phone?.[0]}
				isInvalid={isInvalid && !!errors.phone?.length}
				placeholder="(555) 555-5555"
				label={t("form.phone")}
				startContent={<Icons.Misc.Phone />}
				value={item?.phone ?? ""}
				type="tel"
				onChange={e => setItem({ ...item, phone: e.target.value })}
			/>
			<PlanInformation />
			<Select
				errorMessage={errors.status?.[0]}
				isInvalid={isInvalid && !!errors.status?.length}
				label={t("form.status")}
				startContent={<Icons.Misc.HelpCircle />}
				selectedKeys={[item?.status ?? "active"]}
				onSelectionChange={e => {
					setItem({
						...item,
						status: e.currentKey,
					})
				}}
				placeholder="None"
			>
				<SelectItem key={"active"}>{t("table.active")}</SelectItem>
				<SelectItem key={"expired"}>{t("table.expired")}</SelectItem>
			</Select>
			<Input
				errorMessage={errors.joinDate?.[0]}
				isInvalid={isInvalid && !!errors.joinDate?.length}
				label={t("form.joinDate")}
				startContent={<Icons.Misc.ClipboardPen />}
				type="date"
				value={
					(item?.joinDate && moment.utc(item.joinDate).format("YYYY-MM-DD")) ||
					""
				}
				onChange={e => {
					const date = new Date(e.target.value)
					setItem({ ...item, joinDate: date })
				}}
			/>
		</div>
	)
}

export default function ClientForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			initial={"hidden"}
			variants={appAnimations.general}
			animate={"visible"}
			exit={"exit"}
		>
			<ClientFormHeader />
			<FormContent />
		</motion.div>
	)
}
