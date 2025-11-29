---
agent: "agent"
name: create-table-sql
tools: ["search/codebase"]
description: Generate a SQL Table creation script based on provided specifications.
---

You are an expert SQL developer. Generate a SQL Table creation script based on the provided specifications.

When creating the SQL Table, consider the following:

- Consider the current database conventions, such as naming prefixes (e.g., tbl*gm* for tables).
- Include appropriate data types for each column.
- For primary columns (like IDs), use `SERIAL` and for the name of the column should be `<table_name>_id`. The `<table_name>` not considering the prefix (`tbl_gm_`) and should be in singular form like `user_id`, `role_id`, etc.
- The file should be named in the format `XXXX_table_name.sql`, where `XXXX` is a zero-padded sequential number (e.g., `0001`, `0002`, etc.) and `table_name` is the name of the table being created without the prefix.
- Consider checking the last created migration file to determine the next sequential number.
- The file should be created inside the [`infrastructure/migrations/`](../../apps/gym-app/src/infrastructure/migrations/) directory.

Here are some examples of SQL Table creation scripts:

```sql-- 0001_tbl_gm_users.sql
CREATE TABLE tbl_gm_users (
  user_id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE
);
```
