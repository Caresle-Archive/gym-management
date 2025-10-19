create trigger t_insert_client_log
    after insert or update or delete on tbl_gm_clients
    for each row
    execute function tf_clients_log_action();