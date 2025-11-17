export const queriesTemplate = {
	getAll: `select * from v_gm_templates`,
	getById: `select * from v_gm_templates where template_id = $1`,
}
