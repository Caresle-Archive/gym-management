export const queriesInvoice = {
	getAll: `
		select * from tbl_gm_translog_invoices
		where enabled = true
	`,
	getById: `select * from tbl_gm_translog_invoices where translog_invoice_id = $1`,
	create: `
		insert into tbl_gm_translog_invoices
		(
			client_id,
			amount,
			currency,
			generated_date,
			subscription_start_date,
			subscription_end_date,
			membership,
			file_path
		)
		values ($1, $2, $3, CURRENT_TIMESTAMP, $4, $5, $6, $7)
		returning *
	`,
	update: `
		update tbl_gm_translog_invoices
		set
			client_id = $1,
			amount = $2,
			currency = $3,
			generated_date = CURRENT_TIMESTAMP,
			subscription_start_date = $4,
			subscription_end_date = $5,
			membership = $6,
			file_path = $7
		where translog_invoice_id = $8
		returning *
	`,
	delete: `
		update tbl_gm_translog_invoices
		set enabled = false
		where translog_invoice_id = $1
	`,
}
