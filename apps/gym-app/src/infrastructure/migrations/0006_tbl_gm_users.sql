create table tbl_gm_users(
    user_id serial primary key,
    username varchar(255) not null unique,
    email varchar(255) unique,
    password varchar(255) not null,
    role varchar(50) not null,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);

create table tbl_gm_user_sessions(
    user_session_id serial primary key,
    user_id int references tbl_gm_users(user_id) on delete cascade,
    session_type varchar(20) not null default 'web',
    user_agent text
);

/*
This table will hold the user specific settings for the gym management system.
*/
create table tbl_gm_settings_user(
    setting_user_id serial primary key,
    user_id int not null,
    is_email_enabled boolean not null default true,
    is_push_notifications_enabled boolean not null default true,
    is_weekly_report_enabled boolean not null default true,
    is_payment_alert_enabled boolean not null default true,
    language varchar(10) not null default 'en',
    foreign key (user_id)
        references tbl_gm_users(user_id)
        on delete cascade
);

/*
A trigger will handle when a new user is created the insert into this table will be generated
*/
-- select setval('tbl_gm_settings_user_setting_user_id_seq', (select max(setting_user_id) from tbl_gm_settings_user));