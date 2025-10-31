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
			client_name,
			amount,
			currency,
			generated_date,
			subscription_start_date,
			subscription_end_date,
			membership,
			file_path
		)
		values ($1, $2, $3, $4, CURRENT_TIMESTAMP, $5, $6, $7, $8)
		returning *
	`,
	update: `
		update tbl_gm_translog_invoices
		set
			client_id = $1,
			client_name = $2,
			amount = $3,
			currency = $4,
			generated_date = CURRENT_TIMESTAMP,
			subscription_start_date = $5,
			subscription_end_date = $6,
			membership = $7,
			file_path = $8
		where translog_invoice_id = $9
		returning *
	`,
	delete: `
		update tbl_gm_translog_invoices
		set enabled = false
		where translog_invoice_id = $1
	`,
}
