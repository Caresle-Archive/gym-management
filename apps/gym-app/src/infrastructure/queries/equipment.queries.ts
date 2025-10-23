export const queriesEquipment = {
	getAll: `select json_agg(equipment) equipment from v_gm_equipment`,
	getById: `select * from v_gm_equipment where equipment_id = $1`,
	getStatusCounts: `
        with ds as (
            select
                status,
                COUNT(status) total
            from tbl_gm_equipment
            group by status
            order by status
        )
        select
            json_agg(ds.*) totals
        from ds
    `,
	create: `
        insert into tbl_gm_equipment (
            name,
            equipment_category_id,
            status,
            last_maintenance,
            next_maintenance,
            warranty_active
        )
        values ($1, $2, $3, $4, $5, $6)
        returning *
    `,
	update: `
        update tbl_gm_equipment
        set
            name = $1,
            equipment_category_id = $2,
            status = $3,
            last_maintenance = $4,
            next_maintenance = $5,
            warranty_active = $6
        where equipment_id = $7
        returning *
    `,
	delete: `delete from tbl_gm_equipment where equipment_id = $1`,
}
