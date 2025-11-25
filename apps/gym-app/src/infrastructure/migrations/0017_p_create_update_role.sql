create or replace procedure p_create_update_role(
    p_role_id integer,
    p_role_name varchar,
    p_permissions integer[]
)
language plpgsql
as $$
DECLARE
    v_new_role_id integer;
begin
    if p_role_id is null then
        insert into tbl_gm_roles(name)
        values (p_role_name)
        returning role_id into v_new_role_id;
    else
        update tbl_gm_roles
        set name = p_role_name
        where role_id = p_role_id
        returning role_id into v_new_role_id;
    end if;

    delete from tbl_gm_roles_permission
    where role_id = v_new_role_id;

    if p_permissions is not null and array_length(p_permissions, 1) > 0 then
        insert into tbl_gm_roles_permission(role_id, permission_id)
        select v_new_role_id, unnest(p_permissions);
    end if;

    commit;
end;
$$;