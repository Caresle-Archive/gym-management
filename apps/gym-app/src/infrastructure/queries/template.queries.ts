export const queriesTemplate = {
	getAll: `select * from v_gm_templates`,
	getById: `select * from v_gm_templates where template_id = $1`,
	createTemplateHeader: `
		insert into tbl_gm_templates(name)
		values ($1)
		returning *
	`,
	createTemplateDetail: `
		insert into tbl_gm_templates_det(
			template_id,
			name
		) values ($1, $2)
		returning *
	`,
	updateTemplateDetail: `
		update tbl_gm_templates_det
		set
			primary_color = $1,
			secondary_color = $2,
			font_family = $3,
			logo_url = $4,
			company_name = $5,
			company_address = $6,
			company_phone = $7,
			company_email = $8
		where template_id = $9
		returning *
	`,
}
