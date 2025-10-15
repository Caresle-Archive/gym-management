"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Input, Tooltip } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsMembershipStore } from "../../_states/subscriptions-membership.state"
import { Membership } from "@/domain/entities/membership"
import CurrencySelector from "@/components/shared/currency-selector/currency-selector"
import useCurrencySelector from "@/components/shared/currency-selector/use-currency-selector"
import PlanDescriptionSection from "./plan-description-section"
import { usePlanForm } from "../../_hooks/use-plan-form"

export default function MembershipFormContent() {
	const t = useTranslations(langNamespace.subscriptions)
	const { item, update, errors } = useSubscriptionsMembershipStore(
		state => state,
	)
	const { currencyHandler } = usePlanForm()

	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex flex-col gap-2 flex-1 overflow-y-auto">
			<Input
				isRequired
				isInvalid={isInvalid && !!errors.name}
				errorMessage={errors.name?.[0]}
				value={item?.name ?? ""}
				onChange={e =>
					update({ item: { ...(item as Membership), name: e.target.value } })
				}
				placeholder="Basic"
				label={t("formMembership.name")}
				startContent={<Icons.Misc.Users />}
			/>
			<Input
				isRequired
				isInvalid={isInvalid && !!errors.price}
				errorMessage={errors.price?.[0]}
				value={item?.price?.toString() ?? ""}
				onChange={e =>
					update({ item: { ...(item as Membership), price: +e.target.value } })
				}
				placeholder="0"
				type="number"
				min={0}
				step={0.01}
				label={t("formMembership.price")}
				startContent={<Icons.Misc.Users />}
			/>

			<CurrencySelector hook={currencyHandler} />
			<PlanDescriptionSection />
		</div>
	)
}
