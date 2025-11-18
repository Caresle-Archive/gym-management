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
}
