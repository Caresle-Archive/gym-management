export async function GET() {
	try {
		return Response.json({ msg: "Api GYM Management" })
	} catch (error) {
		console.error(error)
		return Response.json(
			{ msg: "Error" },
			{
				status: 500,
			},
		)
	}
}
