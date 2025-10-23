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

create or replace function tf_plans_log_action()
returns trigger as $$
begin
    case TG_OP
    when 'INSERT' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('CREATE', 'plan', 'CREATED PLAN:' || new.name);
        return new;
    when 'UPDATE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('UPDATE', 'plan', 'UPDATED PLAN:' || old.name || ' TO ' || new.name);
        return new;
    when 'DELETE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('DELETE', 'plan', 'DELETED PLAN:' || old.name);
        return old;
    end case;

	return null;
end;
$$ language plpgsql;

create or replace function tf_subscriptions_log_action()
returns trigger as $$
begin
    case TG_OP
    when 'INSERT' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('CREATE', 'subscriptions', 'CREATED SUBSCRIPTION ID:' || new.subscription_id || ' FOR CLIENT ID:' || new.client_id);
        return new;
    when 'UPDATE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('UPDATE', 'subscriptions', 'UPDATED SUBSCRIPTION ID:' || new.subscription_id || ' STATUS:' || old.status || ' TO ' || new.status);
        return new;
    when 'DELETE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('DELETE', 'subscriptions', 'DELETED SUBSCRIPTION ID:' || old.subscription_id || ' FOR CLIENT ID:' || old.client_id);
        return old;
    end case;

	return null;
end;
$$ language plpgsql;

create or replace function tf_equipment_log_action()
returns trigger as $$
begin
    case TG_OP
    when 'INSERT' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('CREATE', 'equipment', 'CREATED EQUIPMENT ID:' || new.equipment_id);
        return new;
    when 'UPDATE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('UPDATE', 'equipment', 'UPDATED EQUIPMENT ID:' || old.equipment_id || ' TO ' || new.equipment_id);
        return new;
    when 'DELETE' then
        insert into tbl_gm_actions_log(action_type, page, description)
        values ('DELETE', 'equipment', 'DELETED EQUIPMENT ID:' || old.equipment_id);
        return old;
    end case;

	return null;
end;
$$ language plpgsql;