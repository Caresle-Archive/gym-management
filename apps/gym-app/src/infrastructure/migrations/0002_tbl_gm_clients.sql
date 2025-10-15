create type client_status as enum ('active', 'inactive');

create table tbl_gm_clients(
    client_id serial primary key,
    name varchar(255) not null,
    email varchar(255),
    phone varchar(255),
    join_date timestamp default current_timestamp,
    status client_status default 'active'
);

create table tbl_gm_clients_files(
    client_file_id serial primary key,
    client_id int,
    name varchar(255) not null,
    file_path varchar(255) not null,
    file_type varchar(255) not null,
    upload_date timestamp default current_timestamp,
    foreign key (client_id) references tbl_gm_clients(client_id) on delete cascade
);