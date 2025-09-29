create or replace view v_gm_equipment as (
    with category as (
        select * from tbl_gm_equipment_categories
    ), equipment_ds as (
        select
            e.*,
            ec.name equipment_category_name
        from tbl_gm_equipment e
        left join category ec using(equipment_category_id)
    )
    select
        equipment_id,
        row_to_json(equipment_ds) equipment
    from equipment_ds
);