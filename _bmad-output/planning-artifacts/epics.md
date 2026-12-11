---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - _bmad-output/specs/spec-Elite_Hub/SPEC.md
  - _bmad-output/specs/spec-Elite_Hub/functional-requirements.md
  - _bmad-output/specs/spec-Elite_Hub/glossary.md
  - _bmad-output/planning-artifacts/architecture/architecture-Elite_Hub-2026-07-22/ARCHITECTURE-SPINE.md
  - _bmad-output/planning-artifacts/ux-designs/ux-Elite_Hub-2026-07-23/DESIGN.md
  - _bmad-output/planning-artifacts/ux-designs/ux-Elite_Hub-2026-07-23/EXPERIENCE.md
  - _bmad-output/planning-artifacts/prds/prd-Elite_Hub-2026-07-19/prd.md
  - _bmad-output/planning-artifacts/prds/prd-Elite_Hub-2026-07-19/addendum.md
---

# Elite Hub - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for Elite Hub, decomposing the requirements from `SPEC.md` (spec kernel, itself derived from the PRD) and the `ARCHITECTURE-SPINE.md` into implementable stories. No UX design contract exists for this project (no `bmad-ux` run) — UX-level requirements are carried inline via the PRD's/spec's own field-level and interaction detail instead.

## Requirements Inventory

### Functional Requirements

FR-1: A prospective Usuario selects exactly one TipoUsuario at registration; selecting a type immediately reveals that type's fields, before submission.
FR-2: Registration captures type-specific fields per TipoUsuario (Deportista/Marca/Nutricionista/Patrocinador), each with its own required/optional field set, plus correo + contraseña for all types (exact field lists in `functional-requirements.md` CAP-1).
FR-3: TipoUsuario is immutable after registration — no self-service or admin write path may change it once set.
FR-4: All types must accept Terms & Conditions (checkbox + hyperlink to live `terms` content) before account creation.
FR-5: All types set a password at registration, used for subsequent login.
FR-6: Profile photo is not collected at registration; uploaded/updated only post-login, from the profile-edit surface.
FR-7: Fix the ContentEditor modal stacking bug (overlay/panel CSS positioning) so the edit panel is usable, not obscured by its own overlay.
FR-8: Wire ContentEditor onto `privacity.vue` and `aboutUs.vue` (admin-editable), matching the existing `terms` pattern.
FR-9: Remove ContentEditor from `contactUs.vue`, `deportistas.vue`, `marcas.vue`, `nutricionistas.vue`, `patrocinadores.vue`.
FR-10: Persist anonymous contact-form submissions — including the selected `Asunto` and all other form fields — as Mensaje de Contacto records.
FR-11: (Stretch, non-goal unless time allows) Email notification to admin on a new Mensaje de Contacto.
FR-12: Homepage stat counters show live, DB-computed counts of Usuarios by TipoUsuario plus Eventos count, excluding deactivated Usuarios, sharing the same aggregate source as FR-29 so the two never visibly diverge.
FR-13: Any authenticated Usuario (not only admins) can create a Noticia or Evento.
FR-14: The authoring Usuario can edit/delete their own Noticia/Evento; admin can edit/delete any, regardless of authorship.
FR-15: Four segmented directories exist — one per TipoUsuario (Deportistas, Marcas, Nutricionistas, Patrocinadores).
FR-16: Directories load via infinite scroll (not pagination); cards show each type's most relevant summary fields plus profile photo.
FR-17: Clicking a directory card opens a detail view with the full field set; back-navigation returns to the listing. `[ASSUMPTION: scroll position preserved on back-navigation]`
FR-18: A Usuario views/edits only their own profile; admin can edit any profile as an account-recovery stopgap. Profile photo upload/update lives here.
FR-19: Deportistas directory filters on a fixed sport list (fútbol, baloncesto, ciclismo, running, crossfit, voleibol, gimnasia, boxeo, natación, otros); no filter shows all.
FR-20: Only Usuarios with TipoUsuario = Marca can create Ítems de Catálogo, only for their own Marca profile — gate ties to a future per-listing monetization plan.
FR-21: An Ítem de Catálogo has: nombre, tipo de item (servicio | físico), one or more images.
FR-22: Each Marca's profile shows its own catalog section; a separate aggregate Catálogo view lists items across all marcas, browsable by category.
FR-23: No checkout, cart, or payment flow exists for any catalog item in MVP — contact-only listings.
FR-24: Any authenticated Usuario can leave a rating + comment (Reseña) on a Nutricionista's profile — no technical gating verifies actual service use; fake reviews are handled after the fact via admin moderation (FR-36).
FR-25: Nutricionista profiles include an `especialidad` field.
FR-26: Any authenticated Usuario can create a Publicación (text + optional single image).
FR-27: Publicaciones from all Usuarios appear on the home feed, most-recent-first. `[ASSUMPTION: ordering not explicitly specified]`
FR-28: The authoring Usuario can edit/delete their own Publicación; admin can delete (not edit) any, regardless of authorship.
FR-29: Reportes/Indicadores displays a chart (donut or bar) breaking down registered Usuarios by TipoUsuario; totals match FR-12's homepage counts (same aggregate).
FR-30: The underlying numeric counts per TipoUsuario are also displayed, not chart-only.
FR-31: A Usuario can switch the app's theme between light and dark from Settings; the choice persists across sessions (via `localStorage`).
FR-32: Settings continues to host the terms/privacity/aboutUs edit entry points (FR-8) alongside the new theme toggle.
FR-33: Visual refresh across: Deportistas/Marcas/Nutricionistas/Patrocinadores directory and detail views; Eventos/Noticias listing; admin panel; login/register (incl. removing the placeholder `Jugador.jpeg`); sitewide hover micro-interaction on cards. A design refresh of existing patterns, not a rebrand.
FR-34: All visual changes preserve the app's current responsive behavior across breakpoints — a hard constraint / release gate on every touched surface.
FR-35: Migrate uploaded file storage (profile photos, catalog item images, publicación images, content images) off local disk onto persistent, non-local storage — sequenced last, immediately before deploy-readiness.
FR-36: Admin can retract any Reseña and deactivate (block) the Usuario who posted it; a blocked Usuario cannot log in or perform authenticated actions.
FR-37: A Usuario can create at most one Reseña per Nutricionista; a second attempt is rejected.
FR-38: Género and país (across all four registration forms) are selected from a fixed list, same pattern as `deporte` — not free text.
FR-39: Catálogo item categories are selected from a fixed enum for MVP (not admin-manageable/dynamic).
FR-40: While a Usuario's account is deactivated (`activo = false`), their Publicaciones, Ítems de Catálogo, Eventos/Noticias, directory listing, and profile are hidden (not deleted) from public-facing views; reactivating restores visibility. Reseñas are explicitly excluded from this cascade (confirmed, deliberate).
FR-41: Admin has a dedicated inbox view listing all Mensaje de Contacto records, most-recent-first.
FR-42: On successful contact-form submission, the form displays "Registro Guardado con Éxito."
FR-43: The creating Usuario can edit/delete their own Ítem de Catálogo; admin can edit/delete any, regardless of authorship.

### NonFunctional Requirements

NFR-1: Web-only, responsive Nuxt 4 — no native mobile app; every new/modified surface must preserve current responsive behavior across breakpoints (release gate, ties to FR-34).
NFR-2: No anonymous/public visibility — directories, profiles, catálogo, and the home feed all require an authenticated account; only home/terms/contact stay public.
NFR-3: Author-vs-admin authorization must be enforced server-side (not just UI-hidden), following a per-resource action→role model — e.g. admin can delete but not edit another Usuario's Publicación; admin can retract but not edit/delete a Reseña.
NFR-4: Session freshness — `Usuario.activo` and `Usuario.isAdmin` are rechecked from the database once per request (via a shared `requireSession()` primitive); JWT claims alone are never trusted for these two fields.
NFR-5: Deactivated-user content is hidden via one shared active-user filter applied consistently across directories, home feed, catálogo, and eventos/noticias listings; Reseñas are explicitly excluded from this cascade.
NFR-6: Homepage stats and Reportes/Indicadores aggregate counts must never visibly diverge (single shared aggregate source) and must exclude deactivated Usuarios.
NFR-7: Full profile field set, including health-adjacent fields (lesiones, peso, altura) and PII (fecha de nacimiento), is visible to any authenticated viewer on detail views; no field-level privacy control exists in MVP — a deliberate scope cut.
NFR-8: Cost guardrail — no paid infrastructure assumed; free/open-source-tier choices only (realized as Cloudflare R2 for storage, vue-chartjs + chart.js for charting).
NFR-9: The existing session-based auth stack (`next-auth` + `@sidebase/nuxt-auth` + `@next-auth/prisma-adapter`) is retained as-is, not audited/consolidated; `next-auth` must stay below `4.23.0` for `@sidebase/nuxt-auth` compatibility.
NFR-10: Directory infinite-scroll must stay responsive as Usuario count grows — cursor-based pagination, 20 records per batch, one fixed default across all listings.
NFR-11: File uploads must not silently fail or corrupt existing records — insert the DB row first with a null/placeholder image field, then upload, then patch with the resulting URL(s) (cheapest failure mode to detect; the deeper transactional-write gap is explicitly deferred to post-MVP maintenance).
NFR-12: Fixed-value lists (deporte, género, país, catálogo categories) are defined once in a single shared source, never hardcoded per-component.

### Additional Requirements

- **No starter template** — Elite Hub is a brownfield project (existing, working Nuxt 4 app). Epic 1 / Story 1 must NOT include starter-template scaffolding; it should instead address the foundational bug fixes and shared-utility groundwork below, since later epics depend on them.
- **Paradigm (ARCHITECTURE-SPINE AD-1):** Transaction Script — thin `server/api/**` route handlers calling Prisma directly, no service/repository/controller layer. Every new cross-cutting rule (author-or-admin, active-user filter, review-limit, type-gating) must be implemented exactly once as a shared guard function in `server/utils/`, never reimplemented inline per handler.
- **New shared server utilities required (name these files exactly, per the spine):**
  - `server/utils/requireSession.ts` — `activo`/`isAdmin` DB recheck, once per request, every authenticated route (AD-4).
  - `server/utils/guards/` — `authorOrAdmin(resource, action, session)` (action-scoped: `'edit' | 'delete'`, per-resource role matrix in ARCHITECTURE-SPINE AD-1), `activeUserFilter(relation, { bypassForAdmin })`, `requireType`, `reviewLimit` (AD-1, AD-5).
  - `server/utils/storage.ts` — Cloudflare R2 client wrapper, replaces `useStorage('public')`; upload function always returns `Promise<string[]>` (AD-2).
  - `server/utils/aggregates.ts` — shared count queries backing both FR-12 and FR-29/30 (excludes deactivated Usuarios).
- **New frontend guards (ARCHITECTURE-SPINE AD-6):** `app/middleware/admin.ts` (route middleware, admin-only pages, auto-redirect); `app/composables/useResourcePermissions.ts` returning `{ canEdit, canDelete, canRetract }` per resource type — replaces ad hoc `authStore.user?.isAdmin` checks currently copy-pasted across ~10 pages.
- **Existing bugs to close as part of this work (not separately reported, confirmed via code read):**
  - `server/api/content/[page].get.ts` and `.put.ts` instantiate their own `PrismaClient` instead of the shared `server/utils/prisma.ts` singleton — fix to use the singleton.
  - `server/api/profile/index.put.ts` currently allows changing `tipoUsuarioId` via profile edit — must be fixed to enforce FR-3/AD-8 immutability (strip `tipoUsuarioId`/`informacion.tipoUsuarioId` from the write payload).
  - `createError` usage is inconsistent (`statusMessage` vs. `message`) — standardize on `message`.
  - A stray `package-lock.json` exists alongside the canonical `pnpm-lock.yaml` — remove it; pnpm is the sole package manager.
  - Upload filenames must follow `{resource}-{id}-{timestamp}{ext}` with a shared extension allowlist (no silent-overwrite keys, e.g. `profile/index.put.ts`'s current non-timestamped avatar key).
- **New Prisma models needed:** `Publicacion`, `Resena`, `ItemCatalogo`, `MensajeContacto` — Spanish PascalCase naming; canonical relation name `autor` for the authoring Usuario on every new model that has one (`Resena` is the exception, with two named relations: `autor` and `nutricionista`). Full attribute-level schema is implementation detail, not fixed upstream.
- **E2E testing (ARCHITECTURE-SPINE AD-7, PRD §9.3):** integrate the existing but currently-unwired Playwright project into the root pnpm workspace (`webServer` + `baseURL` in `playwright.config.ts`), retire the Python/pytest suite (files + venv) entirely. This is an ongoing parallel track through the whole MVP window, not a one-time migration task — new specs should accompany new features as they land.
- **Deferred items relevant to planning risk (not to be built, but worth epic-level awareness):** hosting/deployment platform is not yet decided; there is no guard against deactivating the last remaining admin account; there is no defined admin account creation/promotion path. Whoever implements FR-36 (admin block) should be aware of the last-admin-lockout risk even though closing it is out of scope for this MVP.

### UX Design Requirements

Extracted from `DESIGN.md` + `EXPERIENCE.md` (`ux-Elite_Hub-2026-07-23`), a brownfield UX contract pair that ratifies the existing "brand chrome" visual language and designs the net-new IA/interaction surfaces this MVP adds.

UX-DR1: Implement DESIGN.md's full token set (colors incl. light+dark variants, typography roles, rounded/spacing scale) as real Tailwind v4 `@theme` CSS variables — today no `@theme` block exists; every value is a hardcoded utility class with no shared source.
UX-DR2: Consolidate card styling sitewide to `rounded-xl shadow-lg overflow-hidden` + `hover:scale-105` — retire `stats.vue`'s `rounded-2xl` no-shadow variant and the admin panel's `rounded-lg shadow-md` variant.
UX-DR3: Consolidate buttons to 3 canonical roles (primary/secondary/destructive per DESIGN.md Components) — retire the green-400/500 "Crear" variant and the blue-400/500/600 admin-misc variants.
UX-DR4: Unify page-shell width to `max-w-[120rem]` sitewide, replacing admin's narrower `max-w-7xl`/`max-w-5xl`.
UX-DR5: Retire the pastel per-category gradient backgrounds (`from-blue-50 to-green-50` etc.) on deportistas/marcas/nutricionistas/patrocinadores/eventos/noticias/admin pages, replacing with brand-chrome-consistent surface tokens.
UX-DR6: Implement dark mode: explicit toggle in Settings (FR-31), `data-theme`/class-based switch (not OS-media-query-only), full dark token set applied, persisted via `localStorage` only, applied before first paint to avoid a flash of the wrong theme.
UX-DR7: Fix the dead `hover:bg-secondary` class in `header.vue` (no such Tailwind token exists today) — wire it to the new real `secondary` token (slate-800).
UX-DR8: Remove the `Jugador.jpeg` stock image from `login.vue`/`register.vue` hero panels; replace with a brand-chrome-consistent pattern/treatment (no new stock photography).
UX-DR9: Promote Eventos and Noticias into the primary header nav (7 links total: Inicio, Eventos, Noticias, Patrocinadores, Deportistas, Marcas, Nutricionistas) — same hamburger-below-`md`/horizontal-at-`md`+ mechanism, unchanged mechanically.
UX-DR10: Home forks by authentication state — authenticated Usuarios see the Publicaciones feed as primary content; unauthenticated visitors keep the existing marketing hero + live stats + feature tiles.
UX-DR11: Build a shared `useResourcePermissions(resource, resourceType)` composable driving every edit/delete/retract control (Eventos/Noticias, Publicaciones, Reseñas, Ítems de Catálogo) per the action→role matrix in ARCHITECTURE-SPINE AD-1 — no bespoke per-page permission checks for these capabilities.
UX-DR12: Build `app/middleware/admin.ts` route guard for admin-only pages (Gestión de usuarios, Mensajes de Contacto inbox, Reportes/Indicadores) with auto-redirect — not conditional rendering after the page has already loaded.
UX-DR13: Build one reusable infinite-scroll list component (cursor-based, 20 records/batch) shared across all 4 directories, the home feed, and the aggregate Catálogo view — including skeleton cold-load state, per-surface empty-state copy, and a quiet end-of-list marker (no dangling spinner).
UX-DR14: Build one reusable sport/category filter-chip component (single-select from a fixed list) shared by the Deportistas sport filter (FR-19) and the Catálogo category filter (FR-39).
UX-DR15: Build an admin table component (row-based, not card-grid) for Gestión de usuarios and the Mensajes de Contacto inbox, including a deactivate/reactivate account control that is visually and semantically distinct from generic content-destructive actions.
UX-DR16: Implement the Accessibility Floor: WCAG 2.2 AA in both themes; `aria-label` on every icon-only control; `aria-live="polite"` announcements for infinite-scroll loading/end states; a shared focus-ring token at AA contrast in both themes; reading-order-matched tab order (incl. row-major card grids and the UserDropdown); explicit required/optional field labeling (never color-only); `prefers-reduced-motion` handling for the card-lift and icon-badge-invert transitions; ≥44px tap targets.
UX-DR17: Implement the Responsive & Platform breakpoint table exactly: card grids 1/2/3/4 columns at `<md`/`md`/`lg`/`xl`; admin tables stack as labeled cards below `md` and become true tabular rows at `md`+; Reportes/Indicadores stacks chart-above-counts below `lg` and goes side-by-side at `lg`+.
UX-DR18: Implement forced-logout handling: a Usuario deactivated mid-session is rejected on their next request (per ARCHITECTURE-SPINE AD-4) and redirected to `/login` with a session-expired message ("Tu sesión ya no es válida. Inicia sesión de nuevo.") — never a "you were blocked" message.
UX-DR19: Use the confirmed microcopy verbatim, not paraphrased — e.g. "Registro guardado con éxito" (FR-42), "No hay publicaciones todavía. Sé el primero en compartir algo.", "Esta acción no se puede deshacer." for every destructive-confirm step, and named error strings that state what's wrong and what to do (per EXPERIENCE.md Voice and Tone).

### FR Coverage Map

FR-1: Epic 1 - Type selection at registration
FR-2: Epic 1 - Type-specific field capture
FR-3: Epic 1 - Type immutability
FR-4: Epic 1 - Mandatory Terms acceptance
FR-5: Epic 1 - Password at registration
FR-6: Epic 2 - Deferred profile photo (upload lives on FR-18's profile-edit surface; Epic 1's registration story only confirms no photo field exists on the registration form itself, no separate story needed for that half)
FR-38: Epic 1 - Fixed género/país lists
FR-7: Epic 1 - Fix ContentEditor modal bug
FR-8: Epic 1 - Wire ContentEditor onto privacity/aboutUs
FR-9: Epic 1 - Remove ContentEditor from non-applicable pages
FR-10: Epic 1 - Persist contact submissions
FR-11: Epic 1 - Email notification (stretch)
FR-41: Epic 1 - Admin inbox for Mensajes de Contacto
FR-42: Epic 1 - Submission confirmation message
FR-12: Epic 1 - Real aggregate homepage counters
FR-13: Epic 1 - Open Eventos/Noticias creation
FR-14: Epic 1 - Author + admin edit/delete on Eventos/Noticias
FR-15: Epic 2 - Segmented directory per type
FR-16: Epic 2 - Infinite-scroll card listing
FR-17: Epic 2 - Click-through detail view
FR-18: Epic 2 - Self-only profile editing, admin override
FR-40: Epic 2 - Deactivated-account content hidden
FR-19: Epic 2 - Deportista sport filter
FR-20: Epic 3 - Marca-only item creation
FR-21: Epic 3 - Catalog item fields
FR-22: Epic 3 - Catalog views
FR-23: Epic 3 - No payment processing
FR-39: Epic 3 - Fixed catalog category list
FR-43: Epic 3 - Catalog item edit/delete
FR-24: Epic 4 - Leave a review
FR-25: Epic 4 - Especialidad field
FR-36: Epic 4 - Review moderation (retract + block)
FR-37: Epic 4 - One review per user per nutricionista
FR-26: Epic 5 - Create a publicación
FR-27: Epic 5 - Home feed ordering
FR-28: Epic 5 - Author + admin moderation
FR-29: Epic 6 - User distribution visualization
FR-30: Epic 6 - Numeric counts alongside chart
FR-31: Epic 7 - Dark/light theme toggle
FR-32: Epic 7 - Content-policy editing surfaced in Settings
FR-33: Epic 7 - Visual refresh across named surfaces
FR-34: Epic 7 - Preserve responsiveness
FR-35: Epic 8 - Migrate uploaded file storage off local disk
FR-46: Epic 5 - Comentarios en publicaciones
FR-47: Epic 5 - Likes/reacciones en publicaciones
FR-48: Epic 2 - Buscador por nombre en directorios
FR-49: Epic 3 - Campos adicionales de Item de Catalogo + carrusel de imagenes
FR-50: Epic 1 - Deportes enfocados + campos dinamicos por deporte/modalidad (registro); Epic 2 - tarjeta/perfil seccionado por modalidad
FR-51: Epic 1 - Multiples perfiles de redes sociales (los 4 tipos de Usuario)
FR-52: Epic 3 - Resenas/calificaciones en Items de Catalogo
FR-56: Epic 9 - Mensajeria directa 1 a 1 entre usuarios, con bloqueo y reporte de mensajes

## Epic List

### Epic 1: Fundamentos y Apertura de Contribución (Checkpoint 1)
Registration correctly captures and locks user type; content editing works everywhere it should; the contact form persists messages with an admin inbox; homepage stats are real; posting eventos/noticias is open to all authenticated users with correct author/admin permissions. Delivers the complete, demoable 2026-08-08 checkpoint. As of Story 1.8/1.9 (2026-10-08 amendment), Deportista registration narrows to 4 focus sports with fully dynamic per-sport/modalidad fields, and every Usuario type can hold multiple social media profiles.
**FRs covered:** FR-1, FR-2, FR-3, FR-4, FR-5, FR-38, FR-7, FR-8, FR-9, FR-10, FR-11, FR-41, FR-42, FR-12, FR-13, FR-14, FR-50, FR-51

### Epic 2: Directorios por Tipo y Perfiles
Each of the four TipoUsuario gets a segmented, infinite-scroll directory with detail views; users manage their own profile with admin recovery override; Deportistas are filterable by sport; deactivated accounts' content is hidden across the app. As of Story 2.6/2.7 (2026-10-08 amendment), directories gain a name search box, and Deportista cards/profiles represent the sport-specific and multi-modalidad fields introduced by Epic 1's FR-50.
**FRs covered:** FR-15, FR-16, FR-17, FR-18, FR-6, FR-40, FR-19, FR-48, FR-50

### Epic 3: Catálogo de Marcas
Marca-typed users list contact-only products/services, browsable in an aggregate catálogo view by fixed category, with author/admin edit-delete. As of Story 3.4/3.5 (2026-10-08 amendment), catalog items gain descripción/precio de referencia/disponibilidad plus an image carousel, and a ratings-and-reviews capability mirroring Epic 4's Nutricionista reviews.
**FRs covered:** FR-20, FR-21, FR-22, FR-23, FR-39, FR-43, FR-49, FR-52

### Epic 4: Reseñas de Nutricionistas y Moderación
Authenticated users leave one rating+comment review per nutricionista; admin can retract bad-faith reviews and deactivate the offending account.
**FRs covered:** FR-24, FR-25, FR-36, FR-37

### Epic 5: Publicaciones y Feed de Inicio
Any authenticated user posts text+optional media (as of Story 5.3, a carousel of up to 10 mixed images/videos) to a shared, most-recent-first home feed, with author/admin moderation. As of Story 5.4/5.5 (2026-10-08 amendment), Usuarios can comment on and like/react to any Publicación.
**FRs covered:** FR-26, FR-27, FR-28, FR-44, FR-46, FR-47

### Epic 6: Reportes/Indicadores
Admin sees a polished chart plus numeric counts of registered users by type, sharing its aggregate source with the homepage stats; Story 6.2 adds a second report sliced by publicación activity.
**FRs covered:** FR-29, FR-30, FR-45

### Epic 7: Settings, Tema y Refresco Visual
Users toggle light/dark theme (persisted via localStorage); the visual refresh (brand-chrome consolidation, retiring pastel gradients, sitewide hover micro-interaction) lands across every named surface without breaking responsiveness.
**FRs covered:** FR-31, FR-32, FR-33, FR-34

### Epic 8: Migración de Almacenamiento de Archivos
Uploaded files move off local disk onto Cloudflare R2, sequenced last so every upload-touching feature built in prior epics migrates once, not twice.
**FRs covered:** FR-35

### Epic 9: Mensajería Directa entre Usuarios `[Added 2026-12-10]`
Any two active Usuarios can hold a private one-to-one text conversation, reached from either party's profile, with near-real-time delivery (SSE, polling fallback), mutual blocking, and a message-reporting flow that keeps admin visibility limited to only what's explicitly reported — never free browsing of private conversations, per Colombian correspondence-privacy law (Constitución Art. 15, Ley 1581 de 2012). New standalone epic, scheduled from the post-MVP backlog (PRD §5.15); not sequenced relative to Epics 1–8.
**FRs covered:** FR-56

## Epic 1: Fundamentos y Apertura de Contribución

Registration correctly captures and locks user type; content editing works everywhere it should; the contact form persists messages with an admin inbox; homepage stats are real; posting eventos/noticias is open to all authenticated users with correct author/admin permissions. Delivers the complete, demoable 2026-08-08 checkpoint.

### Story 1.1: Registro segmentado por tipo

As a prospective user (deportista, marca, nutricionista, or patrocinador),
I want to select my user type at registration and provide type-specific information,
So that my account is correctly segmented from day one.

**Acceptance Criteria:**

**Given** I'm on the registration page
**When** I select a TipoUsuario (Deportista/Marca/Nutricionista/Patrocinador)
**Then** the form immediately reveals that type's specific fields, with no page reload/transition (FR-1)

**Given** I've selected Deportista
**When** I view the revealed fields
**Then** I see: primer nombre, segundo nombre, primer apellido, segundo apellido, deporte (fixed list), fecha de nacimiento, género (fixed list), nacionalidad, ciudad de residencia, biografía corta, altura, peso, teléfono (opcional), nivel deportivo, años de experiencia, objetivos actuales, marcas personales (opcional), lesiones (opcional), link redes sociales (FR-2)

**Given** I've selected Marca
**When** I view the revealed fields
**Then** I see: nombre de la empresa, NIT, teléfono de contacto, dirección, nombre y cargo del contacto, descripción de la empresa, URL red social, URL del aplicativo web (FR-2)

**Given** I've selected Nutricionista
**When** I view the revealed fields
**Then** I see: nombres, apellidos, fecha de nacimiento, género, teléfono, país, ciudad de residencia, descripción corta, título profesional, universidad, año de graduación, especialidad, años de experiencia, certificados adicionales (opcional), modalidad de atención (FR-2)

**Given** I've selected Patrocinador
**When** I view the revealed fields
**Then** I see: nombres, apellidos, fecha de nacimiento, teléfono, país, ciudad, descripción breve, sitio web (opcional) (FR-2)

**Given** any type is selected
**When** I attempt to submit género or país as free text outside the fixed lists
**Then** submission is rejected (FR-38)

**Given** any type
**When** I leave an "(opcional)" field blank
**Then** submission succeeds
**And** leaving any other required field blank causes submission to be rejected

**Given** I have not checked the Terms & Conditions checkbox
**When** I attempt to submit
**Then** submission is blocked
**And** the checkbox is linked via hyperlink to the live `terms` content page (FR-4)

**Given** valid input across all required fields and T&C accepted
**When** I submit
**Then** an account is created with the correct TipoUsuario, correo, and hashed contraseña (FR-5)

**Given** I'm viewing the registration form
**When** I look for a profile-photo upload field
**Then** none exists — photo upload happens post-login only, on the profile-edit surface (Epic 2, FR-6)

**Given** I close the browser tab mid-form
**When** I return to `/register`
**Then** the form is blank — no partial account was created

### Story 1.2: Inmutabilidad de tipo de usuario

As a platform operator,
I want TipoUsuario to be permanently locked after registration,
So that downstream type-gated features (catalog creation, directories) can trust it never changes.

**Acceptance Criteria:**

**Given** a Usuario has completed registration with a TipoUsuario set
**When** they view their own profile-edit form
**Then** no UI control exists to change TipoUsuario

**Given** a Usuario submits a profile-edit request with a modified `tipoUsuarioId`/`informacion.tipoUsuarioId` value (e.g. via direct API call)
**When** the request is processed
**Then** the server strips/ignores the field and the Usuario's type remains unchanged
**And** this closes the existing bug in `server/api/profile/index.put.ts` (lines 93-100, 116-129) that today allows this change to go through

**Given** an admin uses the profile-edit override (FR-18's admin path) on any Usuario
**When** they submit changes
**Then** TipoUsuario cannot be altered through this path either — no write path, including admin override, may change it (AD-8)

**Given** legacy pre-MVP Usuarios (no type, or type set once via the old flow)
**When** this fix ships
**Then** they are left as-is, not backfilled or force-assigned a type (confirmed non-goal)

### Story 1.3: Fix de ContentEditor y reubicación

As an admin,
I want ContentEditor to work correctly where it belongs and disappear where it doesn't,
So that I can maintain terms/privacy/about-us content reliably, without a broken modal or clutter on unrelated pages.

**Acceptance Criteria:**

**Given** I am an admin on `terms`, `privacity`, or `aboutUs`
**When** I click the edit button
**Then** the ContentEditor modal opens with an interactive, usable form panel that is not obscured by its own overlay (FR-7 fix — the panel gets its own stacking context above the overlay)

**Given** I am an admin on `aboutUs` (currently static HTML with no CMS connection)
**When** I save an edit via ContentEditor
**Then** the content persists via the `Content` model and the saved version displays on next load (FR-8)

**Given** I am an admin on `privacity` (which already has a `getContent()` read path)
**When** I save an edit via ContentEditor
**Then** the write path correctly persists and the existing read path reflects the change (FR-8)

**Given** any visitor on `contactUs`, `deportistas`, `marcas`, `nutricionistas`, or `patrocinadores`
**When** the page renders
**Then** no ContentEditor button or component appears anywhere on the page (FR-9)

**Given** `server/api/content/[page].get.ts` and `.put.ts` currently instantiate their own `PrismaClient` instead of using the shared `server/utils/prisma.ts` singleton
**When** this story ships
**Then** both handlers are fixed to use the shared singleton, matching every other handler in the codebase (ARCHITECTURE-SPINE Consistency Conventions) — a natural fit since this story already touches both files

### Story 1.4: Persistencia del formulario de contacto

As an anonymous visitor,
I want my contact-form message (event invitation, partnership interest, promotion, etc.) to actually be saved,
So that Elite Hub receives it and I know it went through.

**Acceptance Criteria:**

**Given** I fill the contact form, including selecting an Asunto from the existing dropdown, with valid input
**When** I submit without being logged in
**Then** a Mensaje de Contacto record is created capturing the Asunto and every other form field (FR-10)

**Given** a successful submission
**When** the request completes
**Then** the form displays "Registro Guardado con Éxito" and no longer behaves as a no-op, replacing the prior setTimeout+alert behavior (FR-42)

**Given** the Mensaje de Contacto model
**When** it's inspected
**Then** it has no foreign key to Usuario (anonymous submissions) and is distinct from the existing `PQRS` model

**Given** time allows before the checkpoint (stretch, not required for MVP acceptance)
**When** a new Mensaje de Contacto is created
**Then** an email notification may be sent to admin (FR-11) — its absence does not block story acceptance

### Story 1.5: Bandeja admin de Mensajes de Contacto

As an admin,
I want a dedicated inbox listing every contact-form submission,
So that I can read and act on them without querying the database directly.

**Acceptance Criteria:**

**Given** I am an admin
**When** I navigate to the Mensajes de Contacto inbox
**Then** I see every persisted Mensaje de Contacto record, most-recent-first (FR-41)

**Given** a record in the inbox
**When** I view it
**Then** I see the selected Asunto and all sender-provided contact details/message content

**Given** the inbox is a row-based list, not a card-grid
**When** it renders
**Then** it uses the shared admin-table component pattern (row dividers, no per-row shadow) — first real usage of this pattern, later reused by Gestión de usuarios and any other admin list (UX-DR15)

**Given** this is an admin-only page
**When** it loads
**Then** access is gated by `app/middleware/admin.ts` route middleware with auto-redirect — first real usage of this guard, not conditional rendering after the page has already loaded (UX-DR12)

**Given** I am not an admin
**When** I attempt to access this view or its underlying route
**Then** the middleware redirects me before the page renders

### Story 1.6: Stats reales del homepage

As any visitor,
I want the homepage stat counters to reflect real registered-user and event counts,
So that the numbers I see are trustworthy, not hardcoded.

**Acceptance Criteria:**

**Given** the current hardcoded values (327+ deportistas, 125+ patrocinadores, 62+ marcas, 86+ nutricionistas, 51+ eventos)
**When** the homepage loads
**Then** these are replaced by live counts computed from the database (FR-12)

**Given** a new Usuario of a given type registers
**When** the homepage is loaded next
**Then** that type's displayed count increases accordingly

**Given** the shared aggregate query (`server/utils/aggregates.ts`, built fresh in this story)
**When** homepage stats are computed
**Then** deactivated Usuarios are excluded from the counts

**Given** this shared aggregate source
**When** Epic 6's Reportes/Indicadores is later built against the same function
**Then** totals never visibly diverge between the two surfaces (SM-4) — this story establishes `aggregates.ts` as the reusable source of truth

### Story 1.7: Apertura de creación de Eventos/Noticias con permisos autor/admin

As any authenticated user,
I want to create Eventos/Noticias, and to edit/delete only my own unless I'm admin,
So that content creation isn't bottlenecked on admin, while abuse is still moderated.

**Acceptance Criteria:**

**Given** I am any authenticated Usuario, not just admin
**When** I submit a new Evento or Noticia
**Then** it is created successfully (FR-13)

**Given** I authored a specific Evento/Noticia
**When** I attempt to edit or delete it
**Then** the action succeeds

**Given** I did not author a specific Evento/Noticia and I am not admin
**When** I attempt to edit or delete it
**Then** the request is rejected server-side via the shared `authorOrAdmin(resource, action, session)` guard (first real usage of this primitive; both edit and delete are admin-and-author-allowed for this resource type per AD-1's matrix)

**Given** I am admin
**When** I edit or delete any Evento/Noticia regardless of authorship
**Then** the action succeeds (FR-14)

**Given** any authenticated request reaches this guard
**When** `requireSession()` runs
**Then** `Usuario.activo`/`isAdmin` are freshly rechecked against the database, not trusted from a stale JWT claim (AD-4, first real usage of this shared primitive)

**Given** the edit/delete buttons on an Evento/Noticia
**When** rendered client-side
**Then** their visibility is driven by the shared `useResourcePermissions('evento_noticia', ...)` composable — first real usage of this primitive — never a bespoke `authStore.user?.isAdmin` check (UX-DR11)

### Story 1.8: Lista de deportes enfocada y campos dinámicos para Fútbol, Boxeo y Otro `[Added 2026-10-08]`

As a prospective or existing Deportista,
I want to select from a focused list of 4 sports (or "otro"), with fields tailored to Fútbol or Boxeo when I pick one of those,
So that the registration form asks me only what's relevant to my sport.

**Acceptance Criteria:**

**Given** I'm on the registration form or editing my profile as Deportista
**When** I open the `deporte` selector
**Then** I see exactly 5 options: fútbol, ciclismo, patinaje, boxeo, otro (FR-50) — replacing today's 10-sport list

**Given** I select fútbol
**When** the form reveals fields
**Then** I see: posición principal, posición secundaria (opcional), pie dominante, club actual, categoría/nivel de competencia, salto vertical, atributos destacados (multi-select chips reusing `FilterChips.vue` + one optional free-text "otras cualidades"), trayectoria de clubes, logros y títulos, reconocimientos individuales, estadísticas de la última temporada, convocatorias/selecciones — per `addendum.md`'s Fútbol spec verbatim

**Given** I select boxeo
**When** the form reveals fields
**Then** I see: categoría de peso, guardia, gimnasio/club y entrenador, estilo de pelea, modalidad (amateur/profesional/ambos — descriptive only), récord, federación/liga u organismo sancionador, convocatorias/logros/rankings — the same uniform set regardless of the modalidad value chosen (no fork, per the user's explicit reversal of the BMX-style split)

**Given** I select otro
**When** the form reveals fields
**Then** I see the existing generic field set completely unchanged (nivel deportivo, años de experiencia, objetivos actuales, marcas personales opcional, lesiones opcional) — no new fields added or removed

**Given** I select ciclismo or patinaje
**When** the form responds
**Then** control hands off to Story 1.9's multi-modalidad mechanism — this story does not implement that path

**Given** altura, peso, nombre/apellido, fecha de nacimiento, and redes sociales (Story 1.10)
**When** any sport is selected
**Then** these remain the already-existing universal FR-2/FR-51 fields, never duplicated per sport

**Given** this narrows the shared `deporte` fixed-list source
**When** this story ships
**Then** Story 2.5's filter chips and the Deportistas directory still reference the OLD 10-sport list until Story 2.7 updates them — flagged as a known, temporary inconsistency between this story and Story 2.7, not a blocker to this story's own acceptance

### Story 1.9: Mecanismo multi-modalidad para Ciclismo y Patinaje `[Added 2026-10-08]`

As a Deportista practicing ciclismo or patinaje,
I want to select one or more modalidades and fill each one's own fields,
So that my profile accurately reflects every discipline I compete in, not just one.

**Acceptance Criteria:**

**Given** I select ciclismo as my deporte
**When** the form proceeds
**Then** I see a modalidad multi-select: Ruta, Montaña/MTB, BMX, Downhill, Pista — I can check any number from 1 up to all 5 at once

**Given** I select patinaje as my deporte
**When** the form proceeds
**Then** I see a modalidad multi-select: Velocidad, Artístico, Freestyle/Slalom, Agresivo/Street/Park — I can check any number from 1 up to all 4 at once

**Given** I select BMX among my ciclismo modalidades
**When** the form proceeds
**Then** it requires choosing Race or Freestyle (sub-modalidad), each revealing its own distinct field subset — per `addendum.md`'s BMX spec (Freestyle's video/reel link is optional, not mandatory)

**Given** I select any patinaje modalidad
**When** the form proceeds
**Then** it requires choosing that modalidad's own sub-modalidad (e.g. Velocidad → Pista/Ruta/Maratón/Relevos), which does NOT change the field set collected afterward — unlike BMX, patinaje's fields stay uniform across its sub-modalidades

**Given** I have chosen my modalidad(es) and any required sub-modalidad
**When** I move to filling fields
**Then** each selected modalidad gets its own tab/accordion section, navigable in any order, each showing a completion indicator — not a forced linear wizard step

**Given** I am filling or have already filled multiple modalidades
**When** I view my own profile afterward
**Then** the fields are displayed sectioned by modalidad, reusing the same tab/accordion component read-only

**Given** the branching decisions (deporte → modalidad selection → sub-modalidad where required)
**When** I navigate the form
**Then** a visible back control or breadcrumb lets me return to any earlier stage without losing already-entered data

**Given** the full field lists per modalidad (Ruta/MTB/BMX/Downhill/Pista for ciclismo; Velocidad/Artístico/Freestyle-Slalom/Agresivo for patinaje)
**When** implementing this story
**Then** they follow `addendum.md`'s "FR-50 — Sport-Specific Fields per Focus Sport" lists exactly, including the confirmed MTB disciplina list (XC/Marathon/Enduro/Trail, no Four Cross, no Downhill) and the confirmed patinaje modalidad list (no Danza, no Roller Derby/Dance, Relevos added under Velocidad)

### Story 1.10: Múltiples perfiles de redes sociales `[Added 2026-10-08]`

As any Usuario (Deportista, Marca, Nutricionista, or Patrocinador),
I want to add more than one social media profile link,
So that I can showcase all my active platforms, not just one.

**Acceptance Criteria:**

**Given** I am any Usuario type, registering or editing my profile
**When** I look for the redes sociales field
**Then** I can add multiple links (e.g. Instagram, Facebook, TikTok, X/Twitter, YouTube), not just the single link it is today (FR-51)

**Given** I already have one or more redes sociales links saved
**When** I view my own profile or another Usuario's detail view
**Then** all saved links are shown, not just the first one

**Given** this applies uniformly
**When** any of the 4 TipoUsuario registers or edits their profile
**Then** the same multi-link control is available — this is not sport/type-specific, unlike Story 1.8/1.9

## Epic 2: Directorios por Tipo y Perfiles

Each of the four TipoUsuario gets a segmented, infinite-scroll directory with detail views; users manage their own profile with admin recovery override; Deportistas are filterable by sport; deactivated accounts' content is hidden across the app.

### Story 2.1: Directorios segmentados con scroll infinito

As an authenticated user,
I want to browse each user type in its own directory with infinite scroll,
So that I can find deportistas, marcas, nutricionistas, or patrocinadores without wading through everyone.

**Acceptance Criteria:**

**Given** I am authenticated
**When** I navigate to the Deportistas, Marcas, Nutricionistas, or Patrocinadores directory
**Then** I see only Usuarios of that TipoUsuario (FR-15)

**Given** a directory listing
**When** it loads
**Then** results load via infinite scroll, not numbered pagination, in cursor-based batches of 20 records (FR-16, NFR-10)

**Given** a directory card
**When** it renders
**Then** it shows the type's most relevant summary fields (e.g. nombre/apellido or razón social for marcas) plus profile photo (FR-16)

**Given** I am not authenticated
**When** I attempt to access any directory route
**Then** I am redirected to `/login` (NFR-2)

**Given** a directory with zero matching records
**When** it loads
**Then** an explicit empty state renders, not a blank or broken container

### Story 2.2: Vista de detalle con navegación de vuelta

As an authenticated user,
I want to click into a directory card and see full profile detail, then return to where I was,
So that I can learn more about someone without losing my place in the list.

**Acceptance Criteria:**

**Given** a directory listing
**When** I click anywhere on a card
**Then** the detail view opens showing the full field set for that Usuario (FR-17)

**Given** the detail view includes health-adjacent/PII fields (fecha de nacimiento, lesiones, peso, altura, etc.)
**When** I view it as any authenticated viewer
**Then** all fields are visible — no field-level privacy control exists in MVP (NFR-7, a deliberate scope cut)

**Given** I am viewing a detail view
**When** I navigate back
**Then** I return to the originating directory listing with my scroll position preserved (FR-17)

### Story 2.3: Edición de perfil propio, foto, y recuperación admin

As an authenticated user,
I want to view and edit only my own profile, including my photo,
So that I control my own information, while admin retains an emergency override for account recovery.

**Acceptance Criteria:**

**Given** I am authenticated
**When** I navigate to my Perfil
**Then** I see and can edit my own Informacion fields

**Given** I am on my Perfil
**When** the edit form renders
**Then** it shows exactly the same field set defined for my TipoUsuario at registration (Story 1.1's per-type field lists — Deportista/Marca/Nutricionista/Patrocinador), pre-filled with my current values, so I can update any of that information at any time after registration

**Given** the TipoUsuario field on my Perfil
**When** the edit form renders
**Then** it is displayed as read-only/informative (not an editable control), consistent with TipoUsuario's immutability (Story 1.2, AD-8)

**Given** I attempt to edit another Usuario's profile via direct request
**When** I am not admin
**Then** the request is rejected (FR-18)

**Given** I am on my profile-edit surface
**When** I upload a photo
**Then** it replaces my previous photo wholesale, never appending — the storage layer returns `Promise<string[]>` per AD-2, but this component only ever displays/sends the array's first element (FR-6)

**Given** I am admin
**When** I access another Usuario's profile-edit route as a recovery override
**Then** I can edit their profile, including a deactivated Usuario's (via `activeUserFilter(..., { bypassForAdmin: true })`), and the edit view is visibly framed ("Editando el perfil de {nombre} como administrador") so I never mistake it for my own profile (UJ-5)

**Given** TipoUsuario is immutable (Story 1.2, AD-8)
**When** I or admin edit a profile through this surface
**Then** no control here can change TipoUsuario either

### Story 2.4: Ocultamiento de contenido por cuenta desactivada

As a platform operator,
I want a deactivated Usuario's content and profile hidden from public-facing views,
So that moderation actions actually take effect across the app, not just on paper.

**Acceptance Criteria:**

**Given** a Usuario's account is deactivated (`activo = false`)
**When** any directory listing is queried
**Then** that Usuario's card and profile do not appear, via the shared `activeUserFilter('autor')` helper — first real usage of this primitive (FR-40)

**Given** a deactivated Usuario
**When** their account is reactivated (`activo = true`)
**Then** their card/profile reappear in directories without needing to be recreated

**Given** a deactivated Usuario mid-session
**When** they make their next authenticated request
**Then** they are rejected (per Story 1.7's `requireSession()` DB-recheck) and redirected to `/login` with "Tu sesión ya no es válida. Inicia sesión de nuevo." — never a "you were blocked" message

**Given** the admin user-management surface
**When** an admin views it
**Then** deactivated Usuarios ARE visible there (bypass parameter), distinct from every public-facing list where they're absent

### Story 2.5: Filtro de deporte en Deportistas

As an authenticated user,
I want to filter the Deportistas directory by sport,
So that I can find athletes in the sport I care about without scrolling through all of them.

**Acceptance Criteria:**

**Given** the Deportistas directory
**When** I view the filter controls
**Then** I see chips for: fútbol, baloncesto, ciclismo, running, crossfit, voleibol, gimnasia, boxeo, natación, otros (FR-19)

**Given** I select a sport filter chip
**When** the list refetches
**Then** only Deportistas with that Deporte appear, via a new first cursor batch, not client-side filtering of already-loaded data

**Given** no filter is selected
**When** the directory loads
**Then** all Deportistas appear

**Given** `app/pages/deportistas.vue` currently hardcodes its own sport list, diverging from this canonical FR-19 list
**When** this story ships
**Then** the hardcoded list is reconciled to source from the single shared fixed-list convention (ARCHITECTURE-SPINE Consistency Conventions)

**Given** the existing "why use the app" marketing CTA section at the top of the deportistas page
**When** this story ships
**Then** it is retained/improved, not removed

### Story 2.6: Buscador por nombre en los directorios `[Added 2026-10-08]`

As an authenticated Usuario browsing a directory,
I want to search by name,
So that I can find a specific person or brand without scrolling through everyone.

**Acceptance Criteria:**

**Given** I am on any of the 4 directories (Deportistas, Marcas, Nutricionistas, Patrocinadores)
**When** I type in the search box (magnifying-glass icon)
**Then** the directory re-fetches its first cursor batch filtered to matches on nombre/apellido (or nombre de empresa for Marcas), case-insensitive (FR-48)

**Given** I am on Deportistas
**When** I have both a search term and a sport filter (FR-19/Story 2.5) active
**Then** both apply together, not mutually exclusive

**Given** I clear the search term
**When** the directory re-fetches
**Then** it returns to the unfiltered (or sport-filtered, if a sport chip is still active) listing

### Story 2.7: Tarjeta de directorio y perfil de Deportista con campos por deporte/modalidad `[Added 2026-10-08]`

As an authenticated Usuario viewing the Deportistas directory or a Deportista's profile,
I want to see the sport-specific fields that matter for that athlete,
So that I get a meaningful summary instead of a generic card that ignores Story 1.8/1.9's new fields.

**Acceptance Criteria:**

**Given** a Deportista with fútbol, boxeo, or otro as their sport
**When** their directory card or detail view renders
**Then** it surfaces that sport's own relevant summary fields (e.g. posición for fútbol, categoría de peso for boxeo)

**Given** a Deportista with one or more ciclismo or patinaje modalidades
**When** their directory card or detail view renders
**Then** the card shows a summary (e.g. modalidad badges) and the detail view shows the full sectioned tab/accordion display (from Story 1.9) for every modalidad they hold

**Given** the existing Deportistas sport filter chips (FR-19, Story 2.5) still reference the old 10-sport list after Story 1.8
**When** this story ships
**Then** the chip list is updated to the narrowed 5-option `deporte` list (fútbol, ciclismo, patinaje, boxeo, otro), resolving Story 1.8's flagged temporary inconsistency

## Epic 3: Catálogo de Marcas

Marca-typed users list contact-only products/services, browsable in an aggregate catálogo view by fixed category, with author/admin edit-delete.

### Story 3.1: Creación de ítems de catálogo restringida a Marca

As a Marca-typed user,
I want to create catalog items for my own profile,
So that I can list what I sell without a sales team.

**Acceptance Criteria:**

**Given** I am a Marca-typed Usuario
**When** I access my profile
**Then** I see a "Mi catálogo" section with an option to add a new item (FR-20)

**Given** I am not Marca-typed
**When** I view my own profile
**Then** no catalog-creation entry point exists at all — not shown-then-blocked, permanently absent since TipoUsuario is immutable (FR-20, FR-3)

**Given** I attempt to create a catalog item via a direct API request while not Marca-typed
**When** the request is processed
**Then** it is rejected server-side via the `requireType` guard

**Given** I create an item
**When** I select a category
**Then** I choose from the fixed enum (starting values: ropa deportiva, equipamiento, suplementos, tecnología, accesorios), not free text (FR-39)

**Given** the fixed category list
**When** compared to the Deporte fixed-list pattern (Story 2.5)
**Then** it follows the same shared single-source convention (ARCHITECTURE-SPINE Consistency Conventions)

**Given** the item is created for my Marca profile
**When** I inspect ownership
**Then** it is tied only to my own Marca, never another's

### Story 3.2: Vistas de catálogo — perfil propio y agregado

As any authenticated user,
I want to view a Marca's catalog on their profile and browse all catalog items in one place,
So that I can discover products/services across brands, not just one at a time.

**Acceptance Criteria:**

**Given** a catalog item
**When** created
**Then** it has: nombre, tipo de item (servicio | físico), and one or more images (FR-21)

**Given** a Marca's profile
**When** I view it
**Then** I see the brand info on top and their own catalog items section below (FR-22)

**Given** the aggregate Catálogo view
**When** I navigate to it
**Then** I see items across all marcas, browsable by category, with a "ver catálogo completo sin filtros" option (FR-22)

**Given** any catalog item anywhere in the app
**When** I look for a checkout, cart, or payment affordance
**Then** none exists — every listing is contact-only (FR-23)

**Given** the aggregate Catálogo view
**When** I look for its entry point
**Then** it's reached via a CTA from the Marcas directory, not a separate top-level nav item

### Story 3.3: Edición y borrado de ítems de catálogo

As a Marca that created a catalog item,
I want to edit or delete my own items, with admin able to moderate any,
So that I can keep my listings accurate and abuse can still be removed.

**Acceptance Criteria:**

**Given** I created a catalog item
**When** I attempt to edit or delete it
**Then** the action succeeds (FR-43)

**Given** a catalog item created by another Marca
**When** I, a different Marca, attempt to edit or delete it
**Then** the request is rejected server-side via `authorOrAdmin(resource, action, session)` — mirroring the same edit+delete-for-both-roles matrix as Eventos/Noticias (Story 1.7), the second real usage of this guard for a symmetric-permission resource

**Given** I am admin
**When** I edit or delete any catalog item regardless of authorship
**Then** the action succeeds

### Story 3.4: Campos adicionales de Ítem de Catálogo `[Added 2026-10-08]`

As a Marca,
I want to add a description, reference price, and availability status to my catalog items,
So that I can give buyers more context without needing a payment flow.

**Acceptance Criteria:**

**Given** I am creating or editing an Ítem de Catálogo
**When** I fill the form
**Then** I can additionally set descripción (free text), precio de referencia (numeric), and disponibilidad — fixed list: Disponible, Agotado, Por pedido (FR-49)

**Given** precio de referencia is set
**When** the item is displayed anywhere
**Then** it is shown as informational only — no checkout, cart, or payment affordance appears (FR-23 still applies unchanged)

**Given** disponibilidad is set
**When** the item is displayed
**Then** the status is visibly shown (e.g. a badge)

### Story 3.5: Carrusel de imágenes en detalle de Ítem de Catálogo `[Added 2026-10-08]`

As any authenticated Usuario viewing an Ítem de Catálogo's detail view,
I want to browse its images as a carousel,
So that I see one image at a time instead of a static grid.

**Acceptance Criteria:**

**Given** an Ítem de Catálogo with multiple images
**When** I open its detail view
**Then** images display one at a time with next/previous navigation, replacing today's static grid + click-to-zoom lightbox (FR-49)

**Given** the carousel
**When** compared to Publicación's existing media carousel (FR-44, Story 5.3)
**Then** it follows the same interaction pattern for consistency

### Story 3.6: Reseñas y calificaciones en Ítems de Catálogo `[Added 2026-10-08]`

As an authenticated Usuario,
I want to leave a rating and comment on a catalog item, and have admin moderate abuse,
So that buyers get real reputation signals on products/services, just like they do on Nutricionistas.

**Acceptance Criteria:**

**Given** I am authenticated and viewing an Ítem de Catálogo's detail view
**When** I submit a rating + comment
**Then** a review is created and visible to anyone who can view that item (mirrors FR-24)

**Given** I have already reviewed a specific Ítem de Catálogo
**When** I attempt to submit a second review for it
**Then** the server rejects the duplicate, mirroring FR-37's one-review-per-Usuario-per-target limit

**Given** a review flagged as fake or bad-faith
**When** admin retracts it
**Then** it no longer appears on the item's detail view, and admin may additionally deactivate the reviewing Usuario, mirroring FR-36 exactly (same destructive-confirm step, same session-rejection cascade via Story 2.4)

**Given** this is a new Prisma model
**When** implemented
**Then** it is a new model (e.g. `ResenaCatalogo`), not a reuse of the existing `Resena` model, which stays scoped to Nutricionista via its two named relations (FR-52)

## Epic 4: Reseñas de Nutricionistas y Moderación

Authenticated users leave one rating+comment review per nutricionista; admin can retract bad-faith reviews and deactivate the offending account.

### Story 4.1: Dejar y ver reseñas de nutricionista

As an authenticated user,
I want to leave a rating+comment review on a nutricionista's profile and see their especialidad,
So that I can share and read real reputation signals, not just a bio.

**Acceptance Criteria:**

**Given** I am authenticated and viewing a Nutricionista's detail page
**When** I submit a rating + comment
**Then** a Reseña is created and visible on that profile to anyone who can view it (FR-24)

**Given** no booking/consumption record exists to verify I actually used the nutricionista's services
**When** I submit a review
**Then** no technical gate blocks it — this is a confirmed decision, not a gap

**Given** I have already reviewed a specific Nutricionista
**When** I attempt to submit a second review for them
**Then** the button/form is replaced with "Ya dejaste una reseña para {nombre}" and the server rejects a duplicate submission (FR-37)

**Given** a Nutricionista's detail view
**When** I view it
**Then** I see their especialidad field alongside name/photo/reviews (FR-25)

### Story 4.2: Moderación de reseñas — retractar y bloquear

As an admin,
I want to retract a fake or bad-faith review and deactivate the account that posted it,
So that reputation abuse has a real consequence, not just a removed comment.

**Acceptance Criteria:**

**Given** a Reseña flagged as fake or bad-faith
**When** admin retracts it
**Then** it no longer appears on the Nutricionista's profile (FR-36)

**Given** admin retracts a review
**When** they also choose to deactivate the reviewing Usuario
**Then** that Usuario's `activo` flag is set to false, and per Story 2.4's cascade, their content is hidden and their session is rejected on their next request

**Given** the retraction action
**When** performed
**Then** it requires the standard destructive-confirm step ("Esta acción no se puede deshacer.")

**Given** a retracted review where the author's account is NOT also blocked
**When** they submit again for the same nutricionista
**Then** it succeeds — a known, accepted limitation carried forward from SPEC.md, not fixed in this story

## Epic 5: Publicaciones y Feed de Inicio

Any authenticated user posts text+optional image to a shared, most-recent-first home feed, with author/admin moderation.

### Story 5.1: Crear y ver publicaciones en el feed

As an authenticated user,
I want to post text and an optional image to a shared feed and see everyone else's posts,
So that I have a reason to open the app daily.

**Acceptance Criteria:**

**Given** I am authenticated
**When** I use the composer, inline at the top of the feed, not a modal
**Then** I can submit text plus an optional single image as a new Publicación (FR-26)

**Given** a new Publicación is created
**When** the feed is loaded
**Then** it appears at the top, most-recent-first (FR-27)

**Given** the feed
**When** it loads
**Then** it fetches via infinite-scroll cursor batches of 20, the same convention as Story 2.1

**Given** a deactivated Usuario's Publicaciones
**When** the feed is queried
**Then** they are hidden per Story 2.4's `activeUserFilter` cascade

**Given** I am NOT authenticated
**When** I open the app's Home
**Then** I see the existing marketing hero, live stats (Story 1.6), and feature tiles instead of a feed — Home forks by authentication state, it does not require login to view (UX-DR10)

### Story 5.2: Moderación de publicaciones — autor y admin

As the author of a Publicación,
I want to edit or delete my own posts, with admin able to remove but not edit any,
So that I control my content while abuse can still be moderated appropriately.

**Acceptance Criteria:**

**Given** I authored a Publicación
**When** I attempt to edit or delete it
**Then** the action succeeds (FR-28)

**Given** a Publicación authored by someone else
**When** I am not admin and attempt to edit or delete it
**Then** the request is rejected via `authorOrAdmin(resource, action, session)`

**Given** I am admin
**When** I attempt to delete another Usuario's Publicación
**Then** the action succeeds

**Given** I am admin
**When** I attempt to EDIT another Usuario's Publicación
**Then** the action is rejected — admin may delete but never edit another's post, per AD-1's asymmetric matrix for this resource, distinct from Eventos/Noticias and Catálogo's uniform matrix

### Story 5.3: Carrusel de imágenes y videos en publicaciones

As an authenticated user,
I want to attach multiple photos and videos to my publicación as a carousel, freely mixed,
So that I can share richer content than a single photo or clip.

**Acceptance Criteria:**

**Given** I am using the composer (or editing my own Publicación, per Story 5.2)
**When** I attach up to 10 media items, in any mix of images and videos
**Then** the upload succeeds and all items are stored as the Publicación's media carousel, in the order I added them (FR-44)

**Given** I attempt to attach an 11th media item
**When** I try to add it
**Then** it is rejected before upload, with a clear message that 10 is the maximum

**Given** any video among the attached items
**When** its duration exceeds 2 minutes
**Then** that item is rejected with a clear message before the Publicación is created/updated — each video is checked independently, images have no duration limit (FR-44)

**Given** a Publicación with a media carousel
**When** it renders in the feed or in its detail view
**Then** items display one at a time with a way to move to the next/previous item; videos play inline with standard controls, images keep the existing click-to-zoom behavior

**Given** I am editing a Publicación that already has a media carousel
**When** I attach a new set of media files and save
**Then** the entire carousel is replaced wholesale by the new set — there is no per-item add/remove on an existing carousel in this MVP (FR-44)

**Given** the media files are uploaded
**When** they're persisted
**Then** they are stored on local disk via the existing upload pattern used for images — no early migration to Epic 8's Cloudflare R2 storage; these are expected to be test uploads that get deleted

### Story 5.4: Comentarios en publicaciones `[Added 2026-10-08]`

As an authenticated Usuario,
I want to comment on a Publicación,
So that I can engage with what others post, not just view it.

**Acceptance Criteria:**

**Given** I am authenticated and viewing a Publicación (feed or detail view)
**When** I submit a comment
**Then** it is created and shown in a list on that Publicación, visible to anyone who can view it (FR-46)

**Given** a Publicación is hidden by the deactivated-account cascade (FR-40, Story 2.4)
**When** its author is deactivated
**Then** its comments are hidden along with it

### Story 5.5: Likes/reacciones en publicaciones `[Added 2026-10-08]`

As an authenticated Usuario,
I want to like a Publicación,
So that I can show quick appreciation without writing a comment.

**Acceptance Criteria:**

**Given** I am authenticated and viewing a Publicación
**When** I tap the like control
**Then** it toggles on, incrementing the visible like count; tapping again toggles it off, decrementing it (FR-47)

**Given** I have already liked a Publicación
**When** I attempt to like it again without unliking first
**Then** the server enforces at most one like per Usuario per Publicación

## Epic 6: Reportes/Indicadores

Admin sees a polished chart plus numeric counts of registered users by type, sharing its aggregate source with the homepage stats.

### Story 6.1: Visualización de distribución de usuarios

As an admin,
I want a polished chart plus numeric counts of registered users by type,
So that I can see community composition at a glance without querying the database.

**Acceptance Criteria:**

**Given** I am admin
**When** I navigate to Reportes/Indicadores
**Then** I see a chart (donut or bar, via vue-chartjs) breaking down registered Usuarios by TipoUsuario (FR-29)

**Given** the same view
**When** I look alongside the chart
**Then** numeric counts per TipoUsuario are also displayed, not chart-only (FR-30)

**Given** the chart's totals
**When** compared to the homepage stats (Story 1.6)
**Then** they match exactly — both are computed via the same shared `server/utils/aggregates.ts` function (SM-4)

**Given** this view is held to a higher visual-polish bar ("muy agradable de ver") than the rest of admin
**When** it renders
**Then** it uses DESIGN.md's full card/shadow/color system, not a bare default chart render

**Given** I am not admin
**When** I attempt to access this view or its route
**Then** access is denied

### Story 6.2: Reporte de publicaciones por tipo de usuario con rango de fechas

As an admin,
I want to see how many publicaciones each type of user has created, filterable by date range,
So that I can understand activity patterns across the community, not just its static composition.

**Acceptance Criteria:**

**Given** I am admin
**When** I navigate to Reportes/Indicadores
**Then** I see a second report showing the count of Publicaciones grouped by the author's TipoUsuario (FR-45)

**Given** this report
**When** no date range is selected
**Then** it shows counts across all Publicaciones to date, grouped by the four TipoUsuario categories

**Given** this report
**When** I select a start and end date
**Then** the counts update to reflect only Publicaciones created within that range (inclusive)

**Given** I am not admin
**When** I attempt to access this view or its route
**Then** access is denied, same as Story 6.1

## Epic 7: Settings, Tema y Refresco Visual

Users toggle light/dark theme (persisted via localStorage); the visual refresh (brand-chrome consolidation, retiring pastel gradients, sitewide hover micro-interaction) lands across every named surface without breaking responsiveness.

### Story 7.1: Toggle de tema claro/oscuro

As a user,
I want to switch between light and dark theme from Settings,
So that I can use the app comfortably regardless of lighting or preference.

**Acceptance Criteria:**

**Given** I am on Settings
**When** I tap the theme toggle
**Then** the app's appearance switches between light and dark instantly, with no page reload and no confirm step (FR-31)

**Given** I switch themes
**When** I return on a later visit on the same device
**Then** my choice persists via `localStorage` — no server round-trip, no cross-device sync (FR-31)

**Given** the theme toggle state changes
**When** using a screen reader
**Then** the change is announced ("Tema oscuro activado")

**Given** Settings
**When** I view it
**Then** the existing content-policy edit entry points (terms/privacity/aboutUs, Story 1.3) are still present alongside the new toggle (FR-32)

**Given** the dark palette
**When** applied
**Then** header/footer flip polarity (white bg/black text) while brand chrome remains the highest-contrast element in both themes

### Story 7.2: Sistema de diseño y consolidación visual

As a user,
I want a visually consistent app instead of today's mismatched buttons/cards/colors,
So that Elite Hub feels like one coherent product, not a patchwork.

**Acceptance Criteria:**

**Given** DESIGN.md's token set
**When** implemented
**Then** it exists as real Tailwind v4 `@theme` CSS variables, not hardcoded utility classes — colors, typography, rounded, spacing (UX-DR1)

**Given** the current 3+ card idioms (`rounded-xl shadow-lg`, `rounded-2xl` no-shadow, `rounded-lg shadow-md`)
**When** this story ships
**Then** every card sitewide uses the single canonical `rounded-xl shadow-lg overflow-hidden` + `hover:scale-105` treatment (UX-DR2, FR-33)

**Given** the current 4+ button idioms
**When** this story ships
**Then** every button uses one of exactly 3 roles: primary, secondary, destructive (UX-DR3)

**Given** the current dual page-shell widths (`max-w-[120rem]` vs `max-w-7xl`/`max-w-5xl`)
**When** this story ships
**Then** every page, including admin, uses the single `max-w-[120rem]` shell (UX-DR4)

**Given** the pastel per-category gradient backgrounds on deportistas/marcas/nutricionistas/patrocinadores/eventos/noticias/admin
**When** this story ships
**Then** they are retired and replaced with brand-chrome-consistent surface tokens (UX-DR5, FR-33)

**Given** the dead `hover:bg-secondary` class in `header.vue`
**When** this story ships
**Then** it's wired to the real `secondary` token (UX-DR7)

**Given** the `Jugador.jpeg` stock image on login/register
**When** this story ships
**Then** it's removed and replaced with a brand-chrome-consistent pattern, no new stock photography introduced (UX-DR8, FR-33)

**Given** the header's current 5 nav links
**When** this story ships
**Then** Eventos and Noticias are promoted into primary nav, 7 links total, using the same hamburger/horizontal mechanism (UX-DR9)

**Given** every visual change in this story
**When** verified
**Then** existing responsive behavior across breakpoints is preserved unbroken (FR-34)

## Epic 8: Migración de Almacenamiento de Archivos

Uploaded files move off local disk onto Cloudflare R2, sequenced last so every upload-touching feature built in prior epics migrates once, not twice.

### Story 8.1: Migración de almacenamiento a Cloudflare R2

As a platform operator,
I want uploaded files moved off local disk to persistent, non-local storage,
So that the app is actually deployable and doesn't lose user content on redeploy.

**Acceptance Criteria:**

**Given** the current Nitro `useStorage('public')` local-disk approach
**When** this story ships
**Then** all file uploads (profile photos, catalog item images, publicación images, content images) go through the new `server/utils/storage.ts` client targeting Cloudflare R2 via an S3-compatible SDK (FR-35, AD-2)

**Given** `storage.ts`
**When** any upload completes
**Then** it always returns `Promise<string[]>`, consistent with every consuming component's expectation established in Stories 2.3, 3.2, and 5.1

**Given** existing images already on local disk (`server/public/*`, currently git-tracked) from pre-migration usage
**When** this story ships
**Then** they are migrated to R2 as part of this work, not left to 404 after cutover

**Given** the app after this migration
**When** a server restart or redeploy occurs
**Then** all uploads and reads remain fully functional with no local-disk state retained

**Given** this story is the last one sequenced in the MVP
**When** it begins
**Then** every other upload-touching feature (profile photo, catalog images, publicación images) is already built against the final storage contract, so nothing migrates twice

**Given** upload filenames today follow inconsistent conventions (e.g. `profile/index.put.ts`'s non-timestamped avatar key, which silently overwrites on re-upload)
**When** every upload path is rewired through `storage.ts` in this story
**Then** all filenames follow the single shared `{resource}-{id}-{timestamp}{ext}` convention with a shared extension allowlist — no path risks a silent overwrite (ARCHITECTURE-SPINE Consistency Conventions)

## Epic 9: Mensajería Directa entre Usuarios

Any two active Usuarios can hold a private one-to-one text conversation, reached from either party's profile, with near-real-time delivery (SSE, polling fallback), mutual blocking, and a message-reporting flow that keeps admin visibility limited to only what's explicitly reported. Scheduled from PRD §5.15 / FR-56 (post-MVP backlog, added 2026-12-04). FR-56's own Notes left several fine-grained items open; this breakdown makes an explicit default call on each so the stories below are directly implementable:

- **Self-delete (own message or whole conversation):** out of scope for this epic — not built in any of the 4 stories below.
- **Read receipts ("visto"):** out of scope — not built.
- **Rate limiting / anti-spam on first contact:** a simple fixed per-Usuario send-rate cap (not a dedicated story) is added in Story 9.1, not a separate anti-spam subsystem.
- **Retention:** messages and resolved reports are kept indefinitely, no auto-expiry — consistent with how Publicaciones/Reseñas already behave elsewhere in the app.
- **Email notifications for new messages:** none — already decided in FR-56 itself (blocked on the unchosen email provider, same as FR-55); in-app indicators only.
- **Multi-instance SSE fan-out:** explicitly not solved here — this epic assumes a single server instance (NFR-8 cost guardrail), a known scaling limitation for whenever the hosting platform is chosen.
- **Data model:** this epic introduces `Conversacion` (exactly one per Usuario pair), `Mensaje` (conversacionId, autorId, contenido, creadoEn), `Bloqueo` (bloqueadorId → bloqueadoId), and `ReporteMensaje` (mensajeId, reporterId, motivo, comentario opcional, estado) — not designed upstream, first concretized here.

### Story 9.1: Núcleo de mensajería 1 a 1

As an authenticated Usuario,
I want to start and hold a private one-to-one text conversation with any other active Usuario,
So that I can communicate inside Elite Hub without relying on public comments or off-platform contact.

**Acceptance Criteria:**

**Given** I'm viewing another active Usuario's detail view (FR-17)
**When** I click "Enviar mensaje"
**Then** it opens my existing conversation with them if one already exists, or starts a new one — there is exactly one `Conversacion` per pair of Usuarios regardless of who initiates (FR-56)

**Given** I am any TipoUsuario
**When** I pick who to message
**Then** there is no follow/connection prerequisite and no TipoUsuario-based restriction — any active Usuario can message any other active Usuario (FR-56)

**Given** I open the "Mensajes" view
**When** it loads
**Then** I see my conversations ordered by most-recent-activity first, each row showing the other participant's name/avatar, a preview of the last message, and an unread indicator; the app header shows my total unread count across all conversations

**Given** an open conversation
**When** I send a text message
**Then** it's persisted via an authenticated POST and appears in my own view immediately; older history loads via a cursor-based paginated GET (20 per batch, same convention as NFR-10)

**Given** messages are text-only in this story
**When** I look for attachment/image support
**Then** none exists yet — deferred until FR-35/Epic 8's storage migration is in place, per FR-56's own Notes

**Given** one of the two participants has `activo = false` (FR-40)
**When** either tries to view or send in that conversation
**Then** it's shown as unavailable and sending is blocked, consistent with the rest of the app's deactivation cascade; existing messages are kept, not deleted, and the conversation resumes normally on reactivation

**Given** a Usuario sending many messages in a short window
**When** they exceed a simple fixed per-Usuario rate cap
**Then** further sends are rejected until the window resets — the lightweight anti-spam guard decided in this epic's scope notes, not a full anti-spam subsystem

### Story 9.2: Entrega en tiempo real (SSE con fallback a polling)

As a Usuario actively chatting,
I want new messages to appear without me having to refresh the page,
So that the conversation feels immediate, not static.

**Acceptance Criteria:**

**Given** an open conversation
**When** the other participant sends a message
**Then** it appears in near real time via a Server-Sent Events stream pushed from the server — no WebSocket infrastructure required (FR-56, delegated-to-builder decision)

**Given** sending is already a normal authenticated POST (Story 9.1)
**When** this story ships
**Then** only the receiving side changes — history still loads over the existing paginated GET, unaffected

**Given** the eventual hosting platform may not support long-lived connections (some serverless hosts)
**When** the SSE connection cannot be established or drops
**Then** the client falls back to short-interval polling of the same GET, with no visible UX difference to the Usuario

**Given** this MVP assumes a single server instance (NFR-8 cost guardrail, no paid infra)
**When** this story ships
**Then** no cross-instance pub/sub is built — multi-instance fan-out stays an explicit known limitation, not solved here

**Given** the unread indicator/header count from Story 9.1
**When** a new message arrives in a conversation I'm not currently viewing
**Then** the indicator and header count update live too, through the same SSE/polling channel

### Story 9.3: Bloqueo entre usuarios

As a Usuario receiving unwanted messages,
I want to block the other participant,
So that they can no longer message me.

**Acceptance Criteria:**

**Given** another Usuario's profile or an open conversation with them
**When** I choose to block them
**Then** a `Bloqueo` record (bloqueador → bloqueado) is created and that Usuario can no longer send me new messages

**Given** I am blocked by someone
**When** I try to send them a message
**Then** my send fails with a neutral message that does not reveal I've been blocked — the block is silent (FR-56)

**Given** I am the blocker
**When** I choose to unblock
**Then** I can do so at any time, restoring the other Usuario's ability to message me again

**Given** blocking only affects messaging
**When** I block someone
**Then** nothing changes in public directories, profiles, or feeds — the block has no effect outside the messaging surface (FR-56)

### Story 9.4: Reporte de mensajes y cola de moderación admin

As a Usuario who received an inappropriate message,
I want to report it to the admin,
So that it can be reviewed without exposing the rest of my private conversation.

**Acceptance Criteria:**

**Given** a message I received in a conversation
**When** I report it
**Then** I pick a reason from a fixed list (acoso, spam, contenido inapropiado, otro) with an optional free-text comment, and a `ReporteMensaje` record is created

**Given** a new report
**When** it's created
**Then** it appears in a new admin queue — a row-based view mirroring the Mensajes de Contacto inbox pattern (FR-41, UX-DR15)

**Given** an admin reviewing a report
**When** they open it
**Then** they see only the reported message plus a small window of messages immediately before/after it — never free browsing of the full conversation or of any other conversation (FR-56 — legal/privacy constraint, Constitución Política Art. 15 + Ley 1581 de 2012)

**Given** an open report
**When** the admin acts on it
**Then** they can dismiss it, delete the reported message (removing it from both participants' view), or deactivate the offending account via the existing FR-40 deactivation mechanism

**Given** this report-only visibility model
**When** this story ships
**Then** the Términos y Condiciones / Política de Privacidad pages are updated to state it explicitly, per FR-56's own Notes
