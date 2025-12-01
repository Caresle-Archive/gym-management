---
agent: "agent"
name: create-endpoint-prompt
tools: ["search/codebase"]
description: Generate a protected API endpoint using hasAccess wrapper based on provided specifications.
---

For creating an endpoint in the Gym Management System, follow these guidelines:

- The file should be placed inside [api](../../apps/gym-app/src/app/api/v1/)
- Please read the contents of the `.github/copilot-instructions.md` file to understand the project structure, especially the section on "Authorization & API Routes".
- The endpoint must be protected using the `hasAccess` wrapper from `@/helpers/has-access`.
- Use the appropriate permission constant from `@/constants/permissions`.
- The endpoint should follow Next.js App Router conventions, with the file named `route.ts`.
