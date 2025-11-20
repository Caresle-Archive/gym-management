create or replace view v_gm_templates as (
	select
		t.*,
		row_to_json(d.*) meta
	from tbl_gm_templates t
	left join tbl_gm_templates_det d using(template_id)
);