export const queriesEquipmentHistory = {
	getByName: `
        select
            *
        from tbl_gm_equipment_history
        where equipment_name = $1
            and action_type <> 'DELETED'
        order by changed_at desc
    `,
	create: `
        insert into tbl_gm_equipment_history (
            equipment_id,
            equipment_name,
            equipment_status,
            action_type,
            change_description,
            meta,
            changed_at
        )
        values (
            $1, $2, $3, $4, $5, $6, CURRENT_TIMESTAMP
        )
        returning *
    `,
	delete: `
        update tbl_gm_equipment_history
        set
            action_type = 'DELETED'
        where equipment_history_id = $1
    `,
	createImageRecord: `
        insert into tbl_gm_equipment_files (
            equipment_id,
            name,
            file_path,
            file_type,
            app_module,
            upload_date
        )
        values (
            $1, $2, $3, $4, $5, CURRENT_TIMESTAMP
        )
        returning *
    `,
}
