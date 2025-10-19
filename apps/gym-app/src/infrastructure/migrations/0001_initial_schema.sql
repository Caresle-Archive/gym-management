create type currency_options as enum ('USD', 'EUR', 'MXN');
create type language_options as enum ('en', 'es');


create table tbl_gm_settings(
    setting_id serial primary key,
    name varchar(255) not null,
    email varchar(255),
    phone varchar(255),
    email_updates boolean default true,
    push_notifications boolean default true,
    weekly_report boolean default true,
    payment_alerts boolean default true,
    timezone varchar(255) default 'America/New_York',
    language language_options default 'en',
    currency currency_options default 'USD'
);

create table tbl_gm_actions_log(
    action_id serial primary key,
    action_type varchar(255) not null,
    page varchar(255) not null,
    description text,
    meta jsonb,
    stamp timestamp default current_timestamp
);