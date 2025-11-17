create table tbl_gm_templates(
    template_id serial primary key,
    name varchar(100) not null
);

create table tbl_gm_templates_det(
    template_det_id serial primary key,
    template_id int references tbl_gm_templates(template_id) on delete cascade,
    name varchar(100) not null,
    primary_color varchar(10) not null default "#000000",
    secondary_color varchar(10) not null default "#FFFFFF",
    font_family varchar(50) not null default "sans-serif",
    logo_url varchar(255),
    company_name varchar(100) not null default "",
    company_address varchar(255) not null default "",
    company_phone varchar(20) not null default "",
    company_email varchar(100) not null default ""
);