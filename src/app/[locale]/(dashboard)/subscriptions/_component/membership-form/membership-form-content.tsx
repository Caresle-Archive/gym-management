"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Input } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsMembershipStore } from "../../_states/subscriptions-membership.state"
import { Membership } from "@/domain/entities/membership"

export default function MembershipFormContent() {
	const t = useTranslations(langNamespace.subscriptions)
	const { item, update, errors } = useSubscriptionsMembershipStore(
		state => state,
	)

	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex flex-col gap-2">
			<Input
				isRequired
				isInvalid={isInvalid}
				errorMessage={errors.name?.[0]}
				value={item?.name ?? ""}
				onChange={e =>
					update({ item: { ...(item as Membership), name: e.target.value } })
				}
				placeholder="Basic"
				label={t("formMembership.name")}
				startContent={<Icons.Misc.Users />}
			/>
		</div>
	)
}
