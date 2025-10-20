"use client"
import Icons from "@/components/icons"
import { queryKeys } from "@/constants/queryKeys"
import { Subscription } from "@/domain/entities/subscription"
import {
	Autocomplete,
	AutocompleteItem,
	Input,
	Select,
	SelectItem,
	Switch,
} from "@heroui/react"
import { useQuery } from "@tanstack/react-query"
import moment from "moment"
import React, { useMemo, useState } from "react"
import { useSubscriptionsStore } from "../../_states/subscriptions.state"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { membershipConsumer } from "@/application/client/membership.client"
import { clientConsumer } from "@/application/client/client.client"
import CurrencySelector from "@/components/shared/currency-selector/currency-selector"
import useCurrencySelector from "@/components/shared/currency-selector/use-currency-selector"
import { DEFAULT_CURRENCY } from "@/constants/currencies"

export default function SubscriptionFormContent() {
	const t = useTranslations(langNamespace.subscriptions)
	const { update, item, errors } = useSubscriptionsStore(state => state)
	const [isEndDateEditable, setIsEndDateEditable] = useState(false)

	const isInvalid = Object.keys(errors).length > 0

	const QClients = useQuery({
		queryKey: [queryKeys.clients],
		queryFn: () => clientConsumer.getAll(),
	})

	const QMembership = useQuery({
		queryKey: [queryKeys.memberships],
		queryFn: () => membershipConsumer.getAll(),
	})

	const clients = useMemo(() => QClients.data ?? [], [QClients.data])
	const memberships = useMemo(() => QMembership.data ?? [], [QMembership.data])
	const currencyHandler = useCurrencySelector()

	return (
		<div className="flex flex-col gap-2">
			<Autocomplete
				isRequired
				items={clients}
				aria-label="Client Selector"
				label={t("form.client")}
				startContent={<Icons.Misc.Users />}
				selectedKey={item?.clientId ?? ""}
				isInvalid={isInvalid && !!errors.clientId?.length}
				errorMessage={errors.clientId?.[0]}
				placeholder="Select a client"
				onSelectionChange={e => {
					update({
						item: { ...(item as Subscription), clientId: e?.toString() ?? "" },
					})
				}}
			>
				{client => (
					<AutocompleteItem key={client.id}>{client.name}</AutocompleteItem>
				)}
			</Autocomplete>
			<Autocomplete
				isRequired
				items={memberships}
				aria-label="Membership selector"
				label={t("form.plan")}
				startContent={<Icons.Misc.Users />}
				selectedKey={item?.planId ?? ""}
				isInvalid={isInvalid && !!errors.planId?.length}
				errorMessage={errors.planId?.[0]}
				placeholder="Select a membership"
				onSelectionChange={e => {
					const membership = memberships.find(m => m.id === e)
					currencyHandler.setCurrency(
						membership?.currency ?? DEFAULT_CURRENCY.value,
					)
					update({
						item: {
							...(item as Subscription),
							planId: membership?.id ?? "",
							price: membership?.price ?? 0,
						},
					})
				}}
			>
				{membership => (
					<AutocompleteItem key={membership.id}>
						{membership.name}
					</AutocompleteItem>
				)}
			</Autocomplete>
			<div className="flex items-center gap-2">
				<Input
					placeholder="0"
					type="number"
					min={0}
					step={0.01}
					label={t("form.price")}
					startContent={<Icons.Misc.Dollar />}
					isRequired
					isInvalid={isInvalid && !!errors.price?.length}
					errorMessage={errors.price?.[0]}
					value={item?.price?.toString() ?? ""}
					onChange={e =>
						update({
							item: { ...(item as Subscription), price: +e.target.value },
						})
					}
				/>
				<CurrencySelector hook={currencyHandler} isDisabled />
			</div>

			<Select
				isInvalid={isInvalid && !!errors.status?.length}
				errorMessage={errors.status?.[0]}
				label={t("form.status")}
				startContent={<Icons.Misc.HelpCircle />}
				selectedKeys={[item?.status ?? "active"]}
				onSelectionChange={e => {
					update({
						item: {
							...(item as Subscription),
							status: e.currentKey?.toString() ?? "",
						},
					})
				}}
			>
				<SelectItem key={"active"}>Active</SelectItem>
				<SelectItem key={"expired"}>Expired</SelectItem>
			</Select>
			<div className="flex items-center gap-2">
				<Input
					isInvalid={isInvalid && !!errors.startDate?.length}
					errorMessage={errors.startDate?.[0]}
					label={t("form.startDate")}
					startContent={<Icons.Misc.Calendar />}
					value={moment.utc(item?.startDate).format("YYYY-MM-DD")}
					type="date"
					onChange={e =>
						update({
							item: {
								...(item as Subscription),
								startDate: new Date(e.target.value),
							},
						})
					}
				/>
				<Input
					type="date"
					label={t("form.endDate")}
					startContent={<Icons.Misc.Calendar />}
					value={moment
						.utc(item?.endDate ?? item?.startDate)
						.add(1, "month")
						.format("YYYY-MM-DD")}
					onChange={e =>
						update({
							item: {
								...(item as Subscription),
								endDate: new Date(e.target.value),
							},
						})
					}
					isDisabled={!isEndDateEditable}
				/>
			</div>

			<div className="flex items-center gap-2">
				<Switch
					defaultSelected
					isSelected={item?.autoRenew ?? true}
					onValueChange={value =>
						update({
							item: { ...(item as Subscription), autoRenew: value },
						})
					}
				>
					{t("form.autoRenew")}
				</Switch>
				<Switch
					isSelected={isEndDateEditable}
					onValueChange={setIsEndDateEditable}
				>
					{t("form.editEndDate")}
				</Switch>
			</div>
		</div>
	)
}
