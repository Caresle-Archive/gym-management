/*
Trigger to create the record in `tbl_gm_user_settings` when a new user is created in `tbl_gm_users`
for saving the user specific settings.
*/

create or replace function tf_create_user_setting()
returns trigger as $$
begin
    insert into tbl_gm_settings_user(
        user_id
    ) values (
        new.user_id
    );

    return new;
end;
$$ language plpgsql;


create trigger t_create_user_setting
    after insert on tbl_gm_users
    for each row
    execute function tf_create_user_setting();