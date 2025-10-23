create trigger t_insert_client_log
    after insert or update or delete on tbl_gm_clients
    for each row
    execute function tf_clients_log_action();

create trigger t_plans_log
    after insert or update or delete on tbl_gm_memberships
    for each row
    execute function tf_plans_log_action();

create trigger t_subscriptions_log
    after insert or update or delete on tbl_gm_subscriptions
    for each row
    execute function tf_subscriptions_log_action();

create trigger t_equipment_log
    after insert or update or delete on tbl_gm_equipment
    for each row
    execute function tf_equipment_log_action();

