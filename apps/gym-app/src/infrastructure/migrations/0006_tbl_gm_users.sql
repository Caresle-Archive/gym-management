create table tbl_gm_users(
    user_id serial primary key,
    username varchar(255) not null unique,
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