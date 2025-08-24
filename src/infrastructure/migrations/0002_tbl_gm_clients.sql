create type client_status as enum ('active', 'inactive');

create table tbl_gm_clients(
    client_id serial primary key,
    name varchar(255) not null,
    email varchar(255),
    phone varchar(255),
    join_date timestamp default current_timestamp,
    status client_status default 'active'
);
