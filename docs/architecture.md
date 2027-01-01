# Community Launch Architecture

## Purpose

Community Launch is an open-source, nonprofit-oriented platform for helping people form recurring local gatherings and build durable community.

The initial product prioritizes:

- Small, recurring groups rather than one-off events
- Local ownership and practical contribution
- Privacy, accessibility, and low-bandwidth use
- Offline success: repeat attendance and belonging
- A simple, maintainable system for a solo developer

Community Launch helps people move from interest to recurring, in-person local connection. The product is successful when people attend the same small gathering at least three times and report increased belonging. The core journey is:

```txt
Neighborhood and interests
  → Discover third places
  → Join or start a recurring small group
  → Meet in person
  → Return regularly
  → Contribute resources or local action
  → Graduate established groups to independent tools
```

## Core principles

- Recurrence over novelty
- Small groups of approximately 3-12 people
- Three to six people is usually enough to begin
- Contribution over passive consumption
- Local ownership over platform dependency
- Low-cost and accessible participation
- Consent, inclusion, and safety by default
- Offline outcomes matter more than screen time

## Architectural approach

This repository is a monorepo because the public site, community application, mobile client, shared domain rules, and infrastructure benefit from one source of truth.

The monorepo keeps these concerns consistent:

- Shared TypeScript types and Zod validation
- Shared business rules and permissions
- Shared accessible UI primitives where appropriate
- Shared formatting, linting, testing, and localization configuration
- Clear boundaries between browser code, server code, and database access

This is not an enterprise microservice architecture. It is designed to be understandable, deployable, and maintainable by one person.

## Repository structure

```txt
apps/
  public-site/          # Astro public website, guides, and resources
  community-app/        # TanStack Start web app, server functions, and API routes
    src/
      routes/
        api/
          v1/           # Public and future mobile-facing endpoints
      server/           # Server-side application logic
  mobile-app/           # Future React Native mobile client, added if needed

packages/
  domain/               # Shared schemas, types, and business rules
  db/                   # Server-only database code; added with the database
  ui/                   # Shared web components, if needed
  i18n/                 # Shared locale data and helpers, if needed
  config/               # Shared tooling configuration, if needed

infra/
  docker/               # Local Docker Compose and development services
  aws/                  # AWS CDK production infrastructure
```

## API and data boundaries

For v1, the web application uses TanStack Start server routes and server functions.

Public and mobile-facing endpoints use:

```txt
/api/v1/*
```

`packages/db` is server-only. It must never be imported by:

- Browser components
- Shared UI packages
- The mobile application
- Public-site code

The mobile application communicates only through HTTPS requests to `/api/v1`. It does not access database code directly.

## Accessibility requirements

The following is not a complete listing, but some examples:

- Maps: Offer list and search views so people don't need the map.
- Status updates: Announce loading, success, and error states to screen readers.
- Keyboard: Make every feature work without a mouse.
- Structure: Use semantic HTML and headings in order.
- Forms: Label every field, add instructions, and tie errors to the right input.
- Zoom: Keep layouts usable when text or the browser is zoomed in.
- Touch: Size mobile tap targets comfortably.
- Contrast: Keep text and controls easy to see against their background.
- Color: Pair color with text or icons so meaning never relies on color alone.

## Privacy requirements

- No advertising or behavioral tracking
- No account is required to browse public content. An account is required for publishing or other server-backed actions.
- No non-essential cookies
- Local data location disclosed in the interface
- A visible reset/delete-local-data control
- Aggregate, de-identified impact measurement only where needed
- Production sessions use `HttpOnly`, `Secure`, and `SameSite=Lax` or stricter cookies

## Internationalization

The supported locales are English, Spanish, Arabic (RTL), and Simplified Chinese:

```txt
/      # English (default)
/es/   # Spanish
/ar/   # Arabic (right-to-left)
/zh/   # Simplified Chinese
```

Shared public-site MDX page layouts live in:

```txt
apps/public-site/src/content/pages/
```

Localized copy and page metadata live in modular TypeScript dictionaries under:

```txt
apps/public-site/src/config/locales/<locale>/
```

Each language switch must navigate to an equivalent translated page whenever that translation exists.

## Safety and concerns — v1

Community Launch publishes community guidelines and provides a contact method for concerns about public listings or gatherings.

### Reporting a concern

1. A person finds the safety contact information on the site.
2. They send their concern using the listed contact method.
3. The maintainer reviews it when able and may correct or remove a listing.

The site does not promise a specific response time and is not an emergency service. For immediate danger, contact local emergency services.

### Scope

V1 uses a manual process. It does not include an in-app report form, moderation queue, or automated moderation.

If the maintainer cannot monitor concerns and remove problematic listings, v1 will use curated listings rather than allowing independent publication.

## Offline behavior

### Offline states

| Action              | Offline behavior                         |
| ------------------- | ---------------------------------------- |
| View public content | Show cached content if available         |
| Browse live map     | Say a connection is needed               |
| Create a draft      | Save on device and mark as unsynced      |
| Save UI preferences | Store on device                          |
| Join a group        | Block submit and offer retry when online |

## Primary product metrics

The platform should not optimize for clicks, feed activity, or time on site.

Primary measures:

| Metric             | Definition                                                            |
| ------------------ | --------------------------------------------------------------------- |
| Repeat attendance  | A person attends the same small gathering at least three times        |
| Reported belonging | Optional participant indication of feeling welcomed or more connected |
| Group continuity   | A recurring group continues meeting over time                         |
| Local contribution | Useful additions to places, guides, or resource commons               |
| Graduation         | Stable groups move to independently owned coordination tools          |

## Domain & Application Routing Boundaries

Community Launch separates its static public marketing and guide site from its interactive web application using dedicated hostnames rather than a `/app/` subpath:

| Hostname                                            | Application                           | Hosting & Routing                         | Purpose                                                                                                |
| :-------------------------------------------------- | :------------------------------------ | :---------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **`communitylaunch.app`**                           | `apps/public-site` (Astro SSG)        | AWS S3 + CloudFront                       | Public landing pages, localized neighborhood/venue guides, mission, safety resources, and SEO sitemap. |
| **`app.communitylaunch.app`**                       | `apps/community-app` (TanStack Start) | Dedicated AWS compute / CloudFront origin | Authenticated group management, proposals, member check-ins, and app APIs (`/api/*`).                  |
| **`notifications.communitylaunch.app`** _(Planned)_ | Transactional Email                   | Amazon SES (`MAIL FROM` subdomain)        | Isolated transactional email reputation for RSVP reminders and account notifications.                  |

### Why Subdomain Separation Over `/app/` Subpath

1. **Simplified CloudFront & CDN Routing:** Each application owns its own DNS `A` Alias record and CloudFront distribution without ordered multi-origin path behaviors (`/app/*` vs. `/*`) or router base-path rewrites.
2. **Cookie & Security Isolation:** Session cookies are scoped strictly to `app.communitylaunch.app`, preventing authenticated cookies from being sent on static asset requests to `communitylaunch.app` and reducing cross-application XSS exposure.
3. **Independent Deployments:** Backend releases, scaling, or maintenance on `app.communitylaunch.app` never touch static CDN caching or `robots.txt` rules on the root domain.
