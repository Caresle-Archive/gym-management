create type currency_options as enum ('USD', 'EUR', 'MXN');
create type language_options as enum ('en', 'es');


/*
This table will hold the general settings for the gym management system.
This configuration will affect the entire system.
*/
create table tbl_gm_settings(
    setting_id serial primary key,
    default_currency currency_options default 'USD',
    timezone varchar(255) default 'UTC'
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
This table will hold the settings for the differents services
that can be enabled/disabled for sharing the invoicing pdf.
For example email, whatsapp, telegram, etc.

Options: Json column to store the configuration of the service
*/
create table tbl_gm_media_share_settings(
    media_share_id serial primary key,
    name varchar(100) not null,
    enabled boolean not null default false,
    options jsonb not null
);

create table tbl_gm_actions_log(
    action_id serial primary key,
    action_type varchar(255) not null,
    page varchar(255) not null,
    description text,
    meta jsonb,
    stamp timestamp default current_timestamp
);

-- Insert of default config

insert into tbl_gm_settings(setting_id, default_currency, timezone)
values(1, 'USD', 'UTC');

insert into tbl_gm_media_share_settings(media_share_id, name, enabled, options)
values (1, 'EMAIL', false, '{}'),
       (2, 'WHATSAPP', false, '{}'),
       (3, 'TELEGRAM', false, '{}');

-- Update of sequences
select setval('tbl_gm_settings_setting_id_seq', (select max(setting_id) from tbl_gm_settings));

/*
A trigger will handle when a new user is created the insert into this table will be generated
*/
-- select setval('tbl_gm_settings_user_setting_user_id_seq', (select max(setting_user_id) from tbl_gm_settings_user));
select setval('tbl_gm_media_share_settings_media_share_id_seq', (select max(media_share_id) from tbl_gm_media_share_settings));