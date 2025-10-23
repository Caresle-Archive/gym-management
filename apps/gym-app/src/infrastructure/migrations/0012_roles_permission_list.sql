insert into tbl_gm_roles_permission (role_id, permission_id)
select 1 as role_id, permission_id from tbl_gm_permissions;

-- REGULAR