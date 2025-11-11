create type subscription_status as enum ('active', 'expired');

create table tbl_gm_memberships(
    membership_id serial primary key,
    name varchar(255) not null,
    price float default 0,
    currency currency_options default 'USD',
    description jsonb
);

create table tbl_gm_subscriptions(
    subscription_id serial primary key,
    client_id int not null,
    membership_id int not null,
    status subscription_status default 'active',
    start_date timestamp default current_timestamp,
    end_date timestamp,
    price_specified float not null default 0,
    currency_specified currency_options not null default 'USD',
    auto_renew boolean default true,
    foreign key (client_id)
        references tbl_gm_clients(client_id)
        on delete no action,
    foreign key (membership_id)
        references tbl_gm_memberships(membership_id)
        on delete no action
);

create table tbl_gm_translog_payments(
    translog_payment_id serial primary key,
    client_name varchar(255) not null,
    email varchar(255),
    phone varchar(255),
    price float not null,
    currency varchar(255) not null,
    payment_date timestamp not null,
    payment_status varchar(255) not null,
    payment_method varchar(255) not null
);

create table tbl_gm_translog_subscriptions(
    translog_subscription_id serial primary key,
    client_name varchar(255) not null,
    email varchar(255),
    phone varchar(255),
    membership varchar(255) not null,
    price float not null,
    currency varchar(255) not null,
    subscription_start_date timestamp not null,
    subscription_end_date timestamp,
    subscription_status varchar(255) not null,
    auto_renew boolean not null,
    payment_status varchar(255) not null,
    payment_date timestamp
);

create table tbl_gm_translog_invoices(
    translog_invoice_id serial primary key,
    client_id int not null,
    client_name varchar(255) not null,
    amount float not null,
    currency varchar(255) not null,
    generated_date timestamp not null,
    subscription_start_date timestamp not null,
    subscription_end_date timestamp not null,
    membership varchar(255) not null,
    file_path varchar(255),
    enabled boolean default true
);


-- View for handle the fetch of subscriptions with membership details
create or replace view v_gm_subscriptions as (
	select
		s.*,
		row_to_json(m.*) membership,
		row_to_json(c.*) client
	from tbl_gm_subscriptions s
	left join tbl_gm_memberships m using(membership_id)
	left join tbl_gm_clients c using(client_id)
    where s.status <> 'expired'
);