create or replace view v_gm_roles as (
	select
		r.*,
		coalesce(
			json_agg(p.*) filter (where p.permission_id is not null),
			'[]'::json
		) permissions
	from tbl_gm_roles r
	left join tbl_gm_roles_permission rp using(role_id)
	left join tbl_gm_permissions p using(permission_id)
	group by r.role_id
);