# Copilot Instructions for Gym Management System

This document provides critical context for AI coding agents working on this monorepo containing three services: **gym-app** (Next.js), **socket-server** (Socket.IO), and **cron-handler** (node-cron).

## Architecture Overview

This project follows **Clean Architecture** with clear separation of concerns:

- **`domain/`**: Core business entities, interfaces (repositories), and domain errors. No external dependencies.
- **`application/`**: Business logic layer containing:
  - **`services/`**: Pure business logic (shared)
  - **`serve/`**: Server-side service instantiation using PostgreSQL repositories
  - **`client/`**: Client-side service instantiation using API repositories
  - **`facades/`**: Orchestration of multiple services for complex operations
- **`infrastructure/`**: External implementations:
  - **`repository/`**: Concrete repository implementations (PostgreClientRepository, ApiClientRepository)
  - **`queries/`**: Centralized SQL queries, views (v*\*), and stored procedures (p*\*)
  - **`migrations/`**: Sequential SQL files for database schema evolution
  - **`mappers/`**: Transform between database models and domain entities

**Critical Pattern**: Services are instantiated differently based on environment:

- Server-side (`*.server.ts`): Uses Postgre\* repositories for direct DB access
- Client-side (`*.client.ts`): Uses Api\* repositories for HTTP requests

## Authorization & API Routes

**Every protected API endpoint MUST use the `hasAccess` wrapper**:

```typescript
import { hasAccess } from "@/helpers/has-access";
import { PERMISSIONS } from "@/constants/permissions";

export async function GET(req: NextRequest, params: any) {
  return hasAccess(
    PERMISSIONS.READ_CLIENT.name,
    req,
    params,
    async (user_id, params) => {
      // Handler logic here
      return NextResponse.json({ data });
    }
  );
}
```

**Key Points**:

- `hasAccess` validates JWT token and checks user permissions before executing handler
- Permission constants in `constants/permissions.ts` map to database IDs (32 permissions total)
- Handler receives `user_id` and `params` as arguments
- All API routes follow Next.js App Router conventions: `app/api/v1/[resource]/route.ts`

## Database Patterns

**PostgreSQL Conventions**:

- **Views**: Prefixed with `v_gm_*` (e.g., `v_gm_clients`, `v_gm_equipment_history`)
- **Stored Procedures**: Prefixed with `p_*` (e.g., `p_create_update_role`, `p_expire_subscriptions`)
- **Trigger Functions**: Prefixed with `tf_*` (e.g., `tf_create_user_setting`)
- **Tables**: Prefixed with `tbl_gm_*` (e.g., `tbl_gm_users`, `tbl_gm_roles_permission`)

**Migrations**:

- Located in `infrastructure/migrations/`, numbered sequentially (e.g., `0017_p_create_update_role.sql`)
- Automatically executed on app startup in numeric order
- Create views, procedures, triggers, and seed data here

**Query Organization**:

- Centralized in `infrastructure/queries/*.queries.ts`
- Export objects like: `queriesRoles = { getAllRoles: '...', createRole: 'call p_create_update_role(...)' }`
- Use parameterized queries with `$1, $2, ...` placeholders
- Array parameters use PostgreSQL `ARRAY[]` syntax: `ARRAY[${p_permissions.join(',')}]::integer[]`

**UPSERT Pattern**:

```sql
-- Always check for NULL before UPSERT to avoid errors
if p_role_id is null then
    insert into tbl_gm_roles(name) values (p_role_name)
    returning role_id into v_new_role_id;
else
    update tbl_gm_roles set name = p_role_name
    where role_id = p_role_id
    returning role_id into v_new_role_id;
end if;
```

## Real-Time Communication (Socket.IO)

**Socket Server**: Separate Node.js service on port 4000

- **Controllers**: `socket-server/controllers/*.controller.js` handle event registration
- **Events**: Defined in `gym-app/src/constants/socket-events.ts` with nested structure:
  ```typescript
  SOCKET_EVENTS.CLIENTS.REFRESH_CLIENTS;
  SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT;
  ```
- **Pattern**: Controllers register listeners that broadcast events to all other clients
- **Resource Locking**: Events like `CLIENT_LOCK_RESOURCE` prevent concurrent modifications

**Integration**:

- Client connects using Socket.IO client in gym-app
- Emit events after mutations (POST/PUT/DELETE) to sync all clients
- Listen for events to trigger UI refresh (e.g., refetch queries)

## Scheduled Tasks (node-cron)

**Cron Handler**: Separate Node.js service for automated tasks

- **Pattern**: `cron.schedule("* * */1 * *", async () => { ... })` runs hourly
- **Queries**: Defined in `cron-handler/queries/*.queries.js`
- **Example**: Expire subscriptions by calling stored procedure `p_expire_subscriptions()`

## React & Next.js Patterns (React 19 + Next.js 16)

**Component Structure**:

- **Avoid `forwardRef`**: React 19 deprecated it. Use `ref` as regular prop:
  ```typescript
  function Component({ ref }: { ref?: React.Ref<HTMLFormElement> }) { ... }
  ```
- **Form Optimization**: Extract form sections to separate components to prevent re-renders causing focus loss
- **Custom Hooks**: Replace `useImperativeHandle` with custom hooks returning handler functions

**State Management**:

- **Zustand**: Global state for auth, settings, socket connection
- **TanStack Query**: Server state with optimistic updates
- **React Hook Form**: Form state with Zod validation

## Naming Conventions

- **Files**: kebab-case (e.g., `client.service.ts`, `equipment-history.queries.ts`)
- **Components**: PascalCase (e.g., `GeneralDashboardLayout`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `SOCKET_EVENTS`, `PERMISSIONS`)
- **Database Objects**: snake_case with prefixes (e.g., `v_gm_clients`, `p_create_update_role`)
- **Variables**: camelCase, prefixed by type in SQL:
  - `v_*` for variables (e.g., `v_new_role_id`)
  - `p_*` for parameters (e.g., `p_role_id`)

## Critical Non-Obvious Commands

**Development**:

```bash
# Start all services (from workspace root)
pnpm dev          # Starts gym-app, socket-server, cron-handler concurrently

# Database migrations (auto-run on app start, but for manual execution)
# Execute SQL files in apps/gym-app/src/infrastructure/migrations/ in numeric order
```

**Docker**:

```bash
# Start PostgreSQL + Mailpit
cd apps/gym-app && docker-compose up -d

# Access Mailpit for email testing: http://localhost:8025
```

## Integration Points

1. **gym-app ↔ PostgreSQL**: Direct connection via `lib/pg.ts` using `pg` library
2. **gym-app ↔ socket-server**: Socket.IO client connects to `ws://localhost:4000`
3. **gym-app ↔ Mailpit**: SMTP on port 1025 for email sending
4. **cron-handler ↔ PostgreSQL**: Direct connection for automated tasks
5. **API Layer**: `application/client/*.client.ts` uses Axios to call Next.js API routes

## Tech Stack Specifics

- **Next.js 16 with App Router**: File-based routing, Server Components by default
- **TypeScript 5**: Strict mode enabled
- **HeroUI (NextUI)**: Component library, import from `@heroui/react`
- **Tailwind CSS**: Utility-first styling with custom theme
- **Zod**: Schema validation for forms and API payloads
- **next-intl**: Internationalization (en/es) with locale prefixes
- **JWT**: Token stored in HTTP-only cookies (`access_token`, `refresh_token`)
- **Framer Motion**: Animation library for UI transitions

## Common Pitfalls

1. **Missing `hasAccess` wrapper**: All protected routes must validate permissions
2. **Incorrect repository instantiation**: Server code must use Postgre* repos, client must use Api* repos
3. **NULL handling in UPSERT**: Always check `if p_id is null` before insert/update
4. **Array parameters in SQL**: Must cast to proper type: `ARRAY[...]::integer[]`
5. **React 19 patterns**: No `forwardRef`, use `ref` as prop; extract components to prevent re-renders
6. **Socket event naming**: Must match constants in `socket-events.ts` exactly
7. **Migration order**: SQL files must be numbered sequentially and never reordered once deployed
