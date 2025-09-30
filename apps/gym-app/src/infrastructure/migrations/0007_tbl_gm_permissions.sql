create type permission_type as enum ('read', 'write', 'delete', 'update');

create table tbl_gm_roles (
    role_id serial primary key,
    name varchar(255) not null unique,
    active boolean default true
);

create table tbl_gm_permissions (
    permission_id serial primary key,
    name varchar(255),
    action_type permission_type default 'read'
);

create table tbl_gm_roles_permission (
    role_permission_id serial primary key,
    role_id int not null,
    permission_id int not null,
    foreign key (role_id)
        references tbl_gm_roles(role_id)
        on delete no action,
    foreign key (permission_id)
        references tbl_gm_permissions(permission_id)
        on delete no action
);