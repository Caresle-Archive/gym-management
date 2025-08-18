import { Button, Card, CardBody, CardHeader, Divider } from "@heroui/react"
import React from "react"

export default function SettingsSecurity() {
	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">System Preferences</h3>
				<p className="text-slate-500">
					Configure your system settings and regional preferences.
				</p>
			</CardHeader>
			<CardBody>
				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold">Password</h3>
						<p className="text-slate-500">
							Change your password to keep your account secure.
						</p>
					</div>
					<Button className="w-fit" variant="bordered">
						Change Password
					</Button>
				</div>
				<Divider className="my-2" />
				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold">Two-Factor Authentication</h3>
						<p className="text-slate-500">
							Add an extra layer of security to your account.
						</p>
					</div>
					<Button className="w-fit" variant="bordered">
						Enable 2FA
					</Button>
				</div>
				<Divider className="my-2" />
				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold">Login Sessions</h3>
						<p className="text-slate-500">
							Manage and review your active login sessions.
						</p>
					</div>
					<Button className="w-fit" variant="bordered">
						View Sessions
					</Button>
				</div>
				<Divider className="my-2" />
				<div className="flex flex-col gap-2">
					<div>
						<h3 className="font-semibold">Delete Account</h3>
						<p className="text-slate-500">
							Permanently delete your account and all associated data
						</p>
					</div>
					<Button color="danger" className="w-fit">
						Delete Account
					</Button>
				</div>
			</CardBody>
		</Card>
	)
}
