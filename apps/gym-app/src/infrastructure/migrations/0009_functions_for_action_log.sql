create or replace function tf_clients_log_action()
returns trigger as $$
begin
    case TG_OP
    when 'INSERT' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('CREATE', 'clients', 'CREATED CLIENT:' || new.name);
        return new;
    when 'UPDATE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('UPDATE', 'clients', 'UPDATED CLIENT:' || old.name || ' TO ' || new.name);
        return new;
    when 'DELETE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('DELETE', 'clients', 'DELETED CLIENT:' || old.name);
        return old;
    end case;

	return null;
end;
$$ language plpgsql;
