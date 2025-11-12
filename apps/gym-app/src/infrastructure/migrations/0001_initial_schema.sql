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

select setval('tbl_gm_media_share_settings_media_share_id_seq', (select max(media_share_id) from tbl_gm_media_share_settings));