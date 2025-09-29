create type equipment_status as enum ('operational', 'out_of_service', 'under_maintenance');

create table tbl_gm_equipment_categories(
    equipment_category_id serial primary key,
    name varchar(255) not null
);

create table tbl_gm_equipment(
    equipment_id serial primary key,
    name varchar(255) not null,
    equipment_category_id int,
    status equipment_status default 'operational',
    last_maintenance timestamp,
    next_maintenance timestamp,
    warranty_active boolean default true,
    foreign key (equipment_category_id)
        references tbl_gm_equipment_categories(equipment_category_id)
        on delete no action
);