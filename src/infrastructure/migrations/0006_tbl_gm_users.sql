create table tbl_gm_users(
    user_id serial primary key,
    username varchar(255) not null unique,
    password varchar(255) not null,
    role varchar(50) not null,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);