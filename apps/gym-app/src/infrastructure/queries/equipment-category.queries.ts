export const queriesEquipmentCategory = {
	getAll: `select * from tbl_gm_equipment_categories order by equipment_category_id`,
	getById: `select * from tbl_gm_equipment_categories where equipment_category_id = $1`,
	create: `
        insert into tbl_gm_equipment_categories (
            name
        ) values ($1)
        returning *
    `,
	update: `
        update tbl_gm_equipment_categories
        set
            name = $1
        where equipment_category_id = $2
        returning *
    `,
	delete: `delete from tbl_gm_equipment_categories where equipment_category_id = $1`,
}
