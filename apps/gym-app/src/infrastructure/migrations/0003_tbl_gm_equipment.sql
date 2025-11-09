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

create table tbl_gm_equipment_history(
    equipment_history_id serial primary key,
    equipment_id int,
    equipment_name varchar(255),
    equipment_status varchar(255),
    action_type varchar(50),
    change_description text,
    meta jsonb default null,
    changed_at timestamp default current_timestamp
    -- foreign key (equipment_id)
    --     references tbl_gm_equipment(equipment_id)
    --     on delete cascade
);

create table tbl_gm_equipment_maintenance(
    equipment_maintenance_id serial primary key,
    equipment_id int,
    foreign key (equipment_id)
        references tbl_gm_equipment(equipment_id)
        on delete cascade
);

-- for files section of each equipment
create table tbl_gm_equipment_files (
	equipment_file_id serial primary key,
	equipment_id int not null,
	name varchar(255) not null,
	file_path varchar(255) not null,
	file_type varchar(255) not null,
	app_module varchar(150) not null,
	upload_date timestamp default current_timestamp,
	foreign key (equipment_id) references tbl_gm_equipment(equipment_id) on delete cascade
);
