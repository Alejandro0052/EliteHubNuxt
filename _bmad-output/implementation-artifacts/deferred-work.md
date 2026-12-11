# Deferred Work

Real issues surfaced during code review that were not caused by the reviewed change and are not actioned yet.

## Deferred from: code review of 1-8-lista-de-deportes-enfocada-y-campos-dinamicos-futbol-boxeo-otro.md (2026-12-01)

- **Non-transactional profile update** — `server/utils/updateUsuarioProfile.ts` writes `informacion` and `usuario` before the deporte block validates; any 400 from the deporte guard/validation leaves a partial save (and skips the red social update). Wrap the whole update in `prisma.$transaction` or validate everything up front.
- **`findFirst` vs `UsuarioDeporte[0]` mismatch** — `updateUsuarioProfile.ts:82` picks an arbitrary `UsuarioDeporte` row (no `orderBy`) while `ProfileEditForm.vue` displays `[0]`; for users with more than one row the "is this a sport change?" check can compare against the wrong row.
- **Nutricionista `"VIRTUAL/PRESENCIAL"` option breaks registration** — `app/pages/register.vue:614` offers a value that doesn't exist in the `ModalidadAtencion` enum (`VIRTUAL | PRESENCIAL | HIBRIDO`); picking it fails the Prisma create. Likely a one-line fix (`HIBRIDO` with a "Virtual/Presencial" label) — high user impact, worth doing soon.
- **Sport logic keyed on display names** — client and server branch on exact `Deporte.nombre` strings ("Fútbol", "Otros"); a rename or Unicode-normalization difference silently disables fields and validation. Consider a stable `codigo` column when Story 2.7 touches the deporte list.
