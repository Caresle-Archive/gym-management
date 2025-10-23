insert into tbl_gm_roles(role_id, name, active)
values
    (1, 'ADMIN', true),
    (2, 'REGULAR', true);

insert into tbl_gm_permissions(permission_id, name, action_type) values
    (1, 'READ_CLIENT', 'get'),
    (2, 'CREATE_CLIENT', 'post'),
    (3, 'UPDATE_CLIENT', 'put'),
    (4, 'DELETE_CLIENT', 'delete'),

    -- Equipment
    (5, 'READ_EQUIPMENT', 'get'),
    (6, 'CREATE_EQUIPMENT', 'post'),
    (7, 'UPDATE_EQUIPMENT', 'put'),
    (8, 'DELETE_EQUIPMENT', 'delete'),

    -- Equipment Category
    (9, 'READ_EQUIPMENT_CATEGORY', 'get'),
    (10, 'CREATE_EQUIPMENT_CATEGORY', 'post'),
    (11, 'UPDATE_EQUIPMENT_CATEGORY', 'put'),
    (12, 'DELETE_EQUIPMENT_CATEGORY', 'delete'),

    -- Equipment Maintenance
    (13, 'READ_EQUIPMENT_MAINTENANCE', 'get'),
    (14, 'CREATE_EQUIPMENT_MAINTENANCE', 'post'),
    (15, 'UPDATE_EQUIPMENT_MAINTENANCE', 'put'),
    (16, 'DELETE_EQUIPMENT_MAINTENANCE', 'delete'),

    -- Invoice
    (17, 'READ_INVOICE', 'get'),
    (18, 'CREATE_INVOICE', 'post'),
    (19, 'UPDATE_INVOICE', 'put'),
    (20, 'DELETE_INVOICE', 'delete'),

    -- Membership
    (21, 'READ_MEMBERSHIP', 'get'),
    (22, 'CREATE_MEMBERSHIP', 'post'),
    (23, 'UPDATE_MEMBERSHIP', 'put'),
    (24, 'DELETE_MEMBERSHIP', 'delete'),

    -- Settings
    (25, 'READ_SETTINGS', 'get'),
    (26, 'CREATE_SETTINGS', 'post'),
    (27, 'UPDATE_SETTINGS', 'put'),
    (28, 'DELETE_SETTINGS', 'delete'),

    -- Subscriptions
    (29, 'READ_SUBSCRIPTIONS', 'get'),
    (30, 'CREATE_SUBSCRIPTIONS', 'post'),
    (31, 'UPDATE_SUBSCRIPTIONS', 'put'),
    (32, 'DELETE_SUBSCRIPTIONS', 'delete');

select setval('tbl_gm_permissions_permission_id_seq', (select max(permission_id) from tbl_gm_permissions));
select setval('tbl_gm_roles_role_id_seq', (select max(role_id) from tbl_gm_roles));