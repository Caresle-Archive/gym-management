import cron from "node-cron"
import { pgQuery } from "./lib/pg.js"
import { queriesSubscriptions } from "./queries/subscriptions.queries.js"

cron.schedule("* * */1 * *", async () => {
	console.log("running a task every hour to expire subscriptions")
	await pgQuery(queriesSubscriptions.expireSubscriptions)
})

console.log("Cron job started...")
