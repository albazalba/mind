# Frontend UI modules

**Paths:** `frontend/components`, `frontend/features`, `frontend/lib`, `frontend/hooks`, `frontend/content`, `frontend/middleware.ts`  
**Stack:** React 19, TypeScript, Tailwind (no third-party UI kit)

## Components (`frontend/components`)

| File | Role |
|---|---|
| `SiteHeader.tsx` / `SiteFooter.tsx` | Public site chrome; header uses `MobileDrawer` below `lg` |
| `layout/MobileDrawer.tsx` | Accessible left/bottom sheet: focus trap, scroll lock, safe-area |
| `Markdown.tsx` | Assistant markdown: `#`/`##`/`###`, lists, bold/italic; editorial typography |
| `JsonLd.tsx` | SEO structured data |
| `seo/KnowledgeArticle.tsx` | Public concept/question/research template + JSON-LD |
| `seo/Breadcrumbs.tsx` | Visible crumbs + BreadcrumbList |
| `seo/TrustPage.tsx` | About / policy chrome |
| `seo/NoIndexLayout.tsx` | Shared `robots: noindex` for auth routes |
| `CitationCard.tsx` / `EvidenceBadge.tsx` | Citation + evidence UI; `CitationCard` supports `compact` for mobile rails |
| `auth/PasswordField.tsx` | Password + show/hide + strength |
| `auth/ReauthForm.tsx` | Re-auth for sensitive settings |

## Features (`frontend/features`)

| Module | Role |
|---|---|
| `workspace/WorkspaceShell.tsx` | Studio sidebar: nav, conversations, **account footer** (Profile / Settings / Sign out), `useSession`. Desktop: sticky sidebar. Mobile: compact header + off-canvas drawer |
| `workspace/ConversationView.tsx` | Thread UI; SSE status + progressive markdown; sticky input with safe-area; mobile context bottom sheet |
| `workspace/RightRail.tsx` | Desktop-only (`xl+`) notebook rail |
| `workspace/SidebarPanel.tsx` | Shared sidebar/context content for rail + mobile sheet |
| `research/ResearchExplorer.tsx` | Plain-language literature search: reviewed library first, optional PubMed, clear empty states |

Account controls live in the sidebar footer of `WorkspaceShell`, not only on the settings page.

## Lib (`frontend/lib`)

| File | Role |
|---|---|
| `api.ts` | Typed `fetch` client; `credentials: "include"`; never stores passwords in state beyond form fields |
| `types.ts` | Shared TS types (`User`, `AuthSession`, messages, research, etc.) |
| `seo.ts` | `SITE`, `generatePageMetadata`, `absoluteUrl`, `NOINDEX` |
| `jsonld.ts` | Organization, WebSite, Article, FAQ, Breadcrumb builders |
| `knowledge-routes.ts` | Cluster `generateStaticParams` / metadata |
| `analytics.ts` | Allowlisted events only; never conversation bodies |

## Other

| Path | Role |
|---|---|
| `hooks/useSession.ts` | Re-exports session hook from WorkspaceShell |
| `content/knowledge/` | Canonical public SEO catalog (clusters, papers, redirects). Import asserts unique titles/URLs and live related links. |
| `middleware.ts` | Cookie gate for `/app`, `/admin` |

## Proxy / config

- `next.config.ts` — security headers, `X-Robots-Tag` on private routes, 301s from legacy flat slugs, `/settings` → studio
- Default backend origin should match the running API (see `frontend/.env.local` `BACKEND_ORIGIN`)

## Responsive layout

- Global utilities in `app/globals.css`: `.touch-target` (44px min), `.page-padding`, `.heading-display`, `.studio-dvh`, `overflow-x: hidden`, `prefers-reduced-motion`.
- Public nav collapses to drawer below `lg`; studio nav below `lg` uses the same `MobileDrawer`.
- Chat context (`RightRail`) is hidden below `xl`; `ConversationView` exposes a bottom sheet instead.
- **Scroll:** studio shell is viewport-locked (`100dvh`). Chat scrolls inside the message pane only; sidebar and right rail scroll independently; other studio pages use `.studio-scroll`.
- Safe-area insets on sticky header, chat input, footer, and drawers.

## Change checklist

- New shared UI → `components/` (presentational) or `features/` (product behavior).
- New API method → `lib/api.ts` + `types.ts` if needed.
- Sidebar/account UX → update `WorkspaceShell` and this doc.
