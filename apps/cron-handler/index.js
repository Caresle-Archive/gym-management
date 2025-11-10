import cron from "node-cron"

cron.schedule("0 3 * * *", () => {
	console.log("running a task every day at 3 AM")
})

console.log("Cron job started...")
