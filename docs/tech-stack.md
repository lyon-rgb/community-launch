# Community Launch Tech Stack

Note: This stack reflects current plans and may change as the project develops or its needs become clearer.

## Applications

| Area              | Technology                              | Purpose                                               |
| ----------------- | --------------------------------------- | ----------------------------------------------------- |
| Public site       | Astro, TypeScript, MDX                  | Mission, resources, starter kits, guides, and stories |
| Community web app | TanStack Start, React, Vite, TypeScript | Interactive community experience and server routes    |
| Mobile app        | Expo, React Native, TypeScript          | Future mobile client using `/api/v1`                  |
| Infrastructure    | AWS CDK, TypeScript                     | Production infrastructure definitions                 |

## Main Community App (Logged In) Frontend

| Concern                 | Technology            | Use                                                 |
| ----------------------- | --------------------- | --------------------------------------------------- |
| Routing                 | TanStack Router       | Typed route definitions and navigation              |
| Server state            | TanStack Query        | Fetching, caching, and mutation state               |
| Forms                   | React Hook Form, Zod  | Typed and accessible validation                     |
| Map UI state            | Zustand               | Bounds, zoom, selected place, filters, drawer state |
| Maps                    | MapLibre GL JS        | Open map rendering and place discovery              |
| Accessible interactions | React Aria Components | Accessible composite controls and interactions      |
| Styles                  | Vanilla Extract       | Typed, component-scoped styling                     |
| Localization            | Paraglide JS          | English and Spanish translations                    |

## Data and server

| Concern        | Technology                             | Use                                         |
| -------------- | -------------------------------------- | ------------------------------------------- |
| Server runtime | TanStack Start server routes/functions | Web server behavior and `/api/v1` endpoints |
| Database       | PostgreSQL with PostGIS                | Relational and geospatial community data    |
| ORM            | Drizzle ORM                            | Typed schema, queries, and migrations       |
| Migrations     | Drizzle Kit                            | Database migration generation and execution |
| Local database | Docker Compose                         | Reproducible local PostGIS environment      |

## Shared packages

| Package               | Responsibility                                               |
| --------------------- | ------------------------------------------------------------ |
| `packages/domain`     | Zod schemas, domain types, permissions, and business rules   |
| `packages/db`         | Server-only Drizzle schema, migrations, and database queries |
| `packages/ui`         | Shared accessible web UI components                          |
| `packages/mobile-ui`  | Shared React Native UI components                            |
| `packages/api-client` | Typed `/api/v1` request and response client                  |
| `packages/i18n`       | Locale data, translation helpers, and language routing       |
| `packages/config`     | Shared TypeScript, lint, test, and formatting configuration  |

## Testing

| Test level           | Technology                     | Focus                                                                      |
| -------------------- | ------------------------------ | -------------------------------------------------------------------------- |
| End-to-end           | Playwright                     | Core user flows, keyboard navigation, offline states, locale switching     |
| Unit and integration | Vitest                         | Business rules, validation, permissions, filtering, and persistence logic  |
| Accessibility        | Playwright plus manual testing | Keyboard paths, focus behavior, form errors, contrast, and zoom resilience |

## Production services

| Service              | Purpose                                          |
| -------------------- | ------------------------------------------------ |
| RDS PostgreSQL       | Production PostgreSQL database                   |
| PostGIS              | Location and geographic queries                  |
| AWS ECS Express Mode | Community application hosting                    |
| AWS S3 + CloudFront  | Static public-site delivery                      |
| AWS Route 53         | DNS                                              |
| AWS Secrets Manager  | Production secrets and environment configuration |
| AWS SES              | Transactional email (only if needed)             |
| AWS CloudWatch       | Logs, metrics, and operational alerts            |
