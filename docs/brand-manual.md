# Nymos Health — Brand Manual

> Live version: `/brand` in Design OS. This document and that page render the same data
> (`design-os/src/lib/brand-tokens.ts`).
>
> **Source of truth:** the approved brand manual (claude.ai canvas "Nymos · Manual de Marca",
> 2026-11-01) for the brand, and `frontend/src/styles/theme-palette.css` for what the app ships. The
> Style Dictionary files in `frontend/src/styles/tokens/` are stale (see Known divergences).
---

## 1. Foundation

Nymos puts a person's whole health record — wearables, exams, appointments, professionals — in one
place, and makes it readable. Every rule below exists to make health data feel calm, trustworthy and
understandable.

**Three principles**

| Principle | What it means in practice |
|---|---|
| Trust before delight | This is medical data. Composure beats personality. No dark patterns, no gamified urgency, no fake progress. |
| Clarity is the feature | A number the patient understands beats a chart that impresses. Always show unit, reference range and meaning. |
| Calm under bad news | A critical result must be unmistakable without being alarming. Colour states the fact; copy states the next step. |

**Personality axes** — where Nymos sits between two poles:

- Clinical ————•—— Human
- Playful ——————•— Serious
- Dense —————•—— Spacious
- Loud ——————•— Quiet

---

## 2. Voice & tone

Portuguese (pt-BR) for patients and professionals; plain language always. The product speaks like a
good clinician: direct, unhurried, never condescending.

| Context | ✗ | ✓ |
|---|---|---|
| Empty state | `Nada por aqui ainda 😢` | `Você ainda não enviou exames. Envie o primeiro para ver sua evolução.` |
| Error | `Erro 500 — falha inesperada` | `Não conseguimos salvar agora. Tente de novo em instantes.` |
| Critical result | `⚠️ ALERTA! Glicose PERIGOSA!` | `Glicose acima da faixa de referência. Vale conversar com seu médico.` |

**Do**
- Say what happened and what to do next, in that order.
- Put the unit and reference range next to every clinical number.
- Address the person directly: "seus exames", not "exames do usuário".
- Keep sentences under 20 words. One idea per sentence.

**Don't**
- Never diagnose. Nymos surfaces data and suggests a conversation.
- No exclamation marks in clinical context. No emoji in results.
- No jargon without a plain-language gloss on first use.
- Never imply urgency to drive a click.

---

## 3. Logo

One mark: an emerald squircle holding a white **N** (`frontend/public/icon-source.svg`). It reads at
16px in a browser tab and at 512px on a splash screen without modification.

| Spec | Value |
|---|---|
| Fill | `#10b981` (primary-500) |
| Letter | `#ffffff`, Plus Jakarta Sans Bold, tracking −0.03em |
| Corner radius | 27% of the side — a squircle, never a circle |
| Clear space | 25% of the mark height on all four sides |
| Minimum size | 24px digital (16px favicon-only), 8mm print |
| Lockup gap | 35% of the mark height between mark and wordmark |

**Variants:** brand (default) · mono-dark (`#0f172a` fill) · mono-light (white fill, dark letter) ·
outline (1-colour, currentColor).

**Do**
- Place the mark on a solid surface with at least 4.5:1 contrast.
- Use mono-light on photography or dark clinical imagery.
- Keep the squircle radius.

**Don't**
- Never recolour the N or gradient-fill the squircle.
- Never rotate, stretch, outline or shadow the mark.
- Never lock to another brand without a divider and equal height.

---

## 4. Colour

One main colour. **Green is people:** brand and action. **Teal (Pulso) is data:** lines only, never
text or a button. Everything else is either a **status** or a **clinical reading**. Colour is never
decorative.

Source: the approved brand manual (claude.ai canvas "Nymos · Manual de Marca", 2026-11-01) and what
the app ships in `frontend/src/styles/theme-palette.css`.

### 4.1 Brand colours

| Name | Hex | Use |
|---|---|---|
| Verde Nymos | `#10b981` | Symbol and highlight. Button on dark grounds, with Noite text |
| Verde 700 | `#047857` | Button and link on light grounds, with white text |
| Noite | `#0e1a17` | Dark brand ground: site, app menu (both themes), share image, social posts and stories |
| Névoa | `#f9fafc` | Light ground of the app and of printed and social pieces |
| Pulso | `#14b8a6` in the symbol · `#0d9488` as a line on light | Lines only: the pulse, charts |
| Tinta | `#1e293b` | Text on light grounds |
| Cinza | `#64748b` | Supporting text |
| Lobos | `#10b981` · `#86d9c0` | The two sides of the heart in the symbol |
| Quase preto | `#0a0e0d` | Workspace of the app's dark theme. Noite stays on the menu |

Example proportion in one piece: 40% Noite · 32% Névoa · 14% Verde · 7% Pulso · 7% Tinta. The green
works because it shows little.

Purple `#6c5ce7` is still used by AI features in the product. It is not a brand colour: never on
the logo, the site or social pieces.

The full emerald ramp (50–900) stays in `brand-tokens.ts` for tints.

### 4.2 Contrast pairs

| Text | Ground | Ratio | |
|---|---|---|---|
| Noite | Verde Nymos | 7.0:1 | ✓ |
| White | Verde 700 | 5.5:1 | ✓ |
| Verde Nymos | Noite | 7.0:1 | ✓ |
| Verde Nymos | Quase preto | 7.7:1 | ✓ |
| Verde 700 | White | 5.5:1 | ✓ |
| Tinta | Névoa | 14:1 | ✓ |
| Cinza | White | 4.8:1 | ✓ |
| White | Verde Nymos | 2.5:1 | ✗ never |
| Verde Nymos | White | 2.5:1 | ✗ never |
| Pulso | anything | — | ✗ lines only |

### 4.3 Status ramps

| Ramp | Base | Note |
|---|---|---|
| Success | `#22c55e` | Standard green |
| Warning | `#c47d0a` | Custom — darker than Tailwind amber, for legibility on white |
| Danger | `#c93545` | Custom — desaturated for clinical calm |
| Info | `#06b6d4` | Cyan |

### 4.4 What the app ships

Components read `--palette-*` (`theme-palette.css`) through `globals.css`; never a hex.

| Role | Light | Dark |
|---|---|---|
| Page background | `#f9fafc` Névoa | `#0a0e0d` Quase preto |
| Card, modal | `#ffffff` | `#111615` |
| Popover, dropdown | `#ffffff` | `#1b2120` |
| App menu (shell nav) | `#0e1a17` Noite | `#0e1a17` Noite |
| Border | `#e2e8f0` | `#2a3130` |
| Border, subtle | `#f1f5f9` | `#1b2120` |
| Text | `#1e293b` Tinta | `#f1f5f9` |
| Text, supporting | `#64748b` Cinza | `#94a3b8` |
| Primary (button, link) | `#047857` Verde 700 | `#10b981` Verde Nymos |
| Primary hover | `#065f46` | `#34d399` |
| Text on primary | `#ffffff` | `#0e1a17` Noite |
| Primary tint | `#e7f8f1` | `#064e3b` |
| Accent, success | `#10b981` | `#34d399` |

### 4.5 Health semantics

Reserved for the clinical reading of a metric. Never reused for UI state.

| Token | Hex | Meaning |
|---|---|---|
| `--nymosSemanticNormal` | `#22c55e` | Value inside the reference range |
| `--nymosSemanticAttention` | `#c47d0a` | Borderline — worth a look |
| `--nymosSemanticAlert` | `#c93545` | Outside range — act now |

**Do**
- Exactly one green-filled primary action per screen.
- Pair every status colour with an icon **and** a label — colour alone fails colour-blind users.
- Social posts: Noite or Névoa ground, Verde Nymos highlight, solid fills only.

**Don't**
- Never use brand green to mean "healthy" — that is `semanticNormal`.
- Never introduce a colour outside this section, not even for one chart.
- Never set white text on Verde Nymos, or Verde Nymos text on white (2.5:1).
- Never set text in Pulso.

---

## 5. Typography

**Geist to read, Geist Mono to measure.** Both are free on Google Fonts and already ship in the web
app (`frontend/src/app/layout.tsx`) and the mobile app.

| Role | Family | Weights |
|---|---|---|
| Titles and text | **Geist** | 400 text · 500 emphasis · 600 title |
| Health numbers and units, captions | **Geist Mono** | 400 · 500 |

### Type scale

| Style | Family · weight | Size / line-height | Tracking |
|---|---|---|---|
| Display | Geist 600 | 56 / 60 | −3% |
| Title | Geist 600 | 32 / 38 | −2% |
| Subtitle | Geist 500 | 20 / 28 | 0 |
| Body | Geist 400 | 16 / 26 | 0 |
| Caption | Geist Mono 500, uppercase | 12 | +14% |

**Do**
- Every health number carries its unit, in mono: `72,4 kg`, `118 mg/dL`, `8.432 passos`.
- Brazilian number format: comma for decimals, dot for thousands.
- The logo's name is Geist Bold converted to curves. Always use the logo file; never type the name
  in its place.

**Don't**
- No third typeface, ever.
- No 300 weight — it disappears against light surfaces.
- No all-caps beyond 12px captions.

---

## 6. Space & shape

**Spacing** — 4px base. Use the scale, never an arbitrary value.

`1`=4 · `2`=8 · `3`=12 · `4`=16 · `5`=20 · `6`=24 · `8`=32 · `10`=40 · `12`=48 · `16`=64 · `20`=80 · `24`=96

Common: 16 default padding · 24 card padding · 32 gap between sections · 48 page margin.

**Radius**

| Token | px | Use |
|---|---|---|
| `sm` | 4 | Badges, chips |
| `md` | 8 | Buttons, inputs |
| `lg` | 12 | Cards |
| `xl` | 16 | Modals |
| `2xl` | 24 | Featured cards, hero tiles |
| `full` | 9999 | Avatars, pills |

**Elevation**

| Token | Value | Use |
|---|---|---|
| `sm` | `0 1px 2px rgba(0,0,0,.05)` | Resting card |
| `md` | `0 4px 6px -1px rgba(0,0,0,.1)` | Hovered card |
| `lg` | `0 10px 15px -3px rgba(0,0,0,.1)` | Dropdown, popover |
| `xl` | `0 20px 25px -5px rgba(0,0,0,.1)` | Modal |
| `inner` | `inset 0 2px 4px rgba(0,0,0,.05)` | Pressed input |

Border widths: 1px default, 2px focus only.

---

## 7. Iconography

Lucide React, **stroke 1.75**, no fills. Icons clarify a label; they never replace one in navigation
or clinical context.

Sizes: **16** inside inputs and badges · **20** in buttons and lists · **24** in headers · **32** in
empty states.

Gradient tiles (48px, radius-lg, white icon) are the only place gradients appear — never behind text:

- Health: `linear-gradient(135deg, #10b981, #14b8a6)`
- AI: `linear-gradient(135deg, #6c5ce7, #8b5cf6)`
- Documents: `linear-gradient(135deg, #06b6d4, #0ea5e9)`

Core set — one meaning, one icon, product-wide: Metrics `HeartPulse` · Exams `FileText` ·
Appointments `Calendar` · Progress `TrendingUp` · AI `Brain` · Privacy `Shield` · Profile `User` ·
Alerts `Bell` · Upload `Upload` · Search `Search` · Settings `Settings` · Done `CheckCircle2`.

---

## 8. Components

| Component | Spec |
|---|---|
| Button | Heights 32 / 40 / 48, radius-md, semibold. Variants: primary (emerald fill), secondary (emerald outline), ghost, danger. One primary per screen; destructive always confirms. |
| Input | Height 40, radius-md, 1px border. Focus: `borderFocus` + 3px 18%-alpha halo. Error: danger border + helper text. |
| Badge | radius-sm (pill for filters), 12px/500, subtle by default, solid for counts. |
| Alert | radius-lg, 20px icon, status `bg` / `border` / `text` triad. |
| Card | radius-lg, padding 24, `shadow-sm` at rest, `shadow-md` on hover, lift −2px. |
| Metric card | Label (xs, uppercase) → value (3xl bold) + unit (sm) → status dot + delta. Colour comes from the health semantics, not the brand. |
| Avatar | radius-full, `primary-50` background, `primary-700` initials, `primary-200` border. |

All components ship light **and** dark in the same commit.

---

## 9. Data visualisation

Series palette, assigned in order — never by taste:

`#10b981` → `#14b8a6` → `#6c5ce7` → `#06b6d4` → `#c47d0a` → `#ec4899`

**Do**
- Draw the reference range as a shaded band behind the series.
- Label axes with the unit (mg/dL, bpm) — never a bare number.
- Use dashes or markers as well as colour to separate series.

**Don't**
- No 3D, no donut with more than four slices, no dual Y axis.
- No red/green as the only difference between two series.
- No truncated Y axis on clinical values — it exaggerates change.

---

## 10. Motion & depth

| Token | Value | Use |
|---|---|---|
| `fast` | 150ms ease | Colour, opacity, hover |
| `base` | 200ms ease | The default |
| `slow` | 300ms ease | Sheets, expanding panels |
| `slower` | 500ms ease | Page-level transitions only |

Z-index: base 0 · dropdown 10 · sticky 20 · overlay 30 · modal 40 · toast 50 · tooltip 60.

Motion confirms that something happened. Anything a person waits for gets a skeleton, not a spinner.
Respect `prefers-reduced-motion`: drop translation and scale, keep opacity.

---

## 11. Accessibility

WCAG 2.1 AA is the floor.

- **Contrast** — 4.5:1 for text, 3:1 for icons and meaningful borders. Verified in both themes.
- **Focus** — visible ring on every interactive element: 2px `borderFocus` + 3px 18%-alpha halo.
- **Targets** — minimum 44×44px touch target even when the visual control is 32px.
- **Never colour alone** — every status carries an icon and a text label.
- **Motion** — honour `prefers-reduced-motion`; no auto-playing animation over data.
- **Language** — clinical terms get a plain-language gloss the first time they appear on a screen.

---

## 12. Using the tokens

```css
.card {
  background: var(--nymosSurfacePrimary);
  border: 1px solid var(--nymosBorderDefault);
  border-radius: var(--nymosRadiusLg);
  padding: var(--nymosSpace6);
  box-shadow: var(--nymosShadowSm);
}

.card__title {
  color: var(--nymosTextPrimary);
  font-size: var(--nymosFontSizeXl);
  font-weight: var(--nymosFontWeightSemibold);
}
```

**Rules**

1. Never hardcode a hex in a component.
2. Never read a ramp from a component — use the role (`--palette-primary`, not a hex or an emerald step).
3. Every component ships light and dark in the same commit.
4. New colour? `theme-palette.css` first, then this manual.

**Where things live**

| What | Path |
|---|---|
| App palette (source of truth) | `frontend/src/styles/theme-palette.css` |
| Approved brand manual | claude.ai canvas "Nymos · Manual de Marca" (2026-11-01) |
| This manual, in writing | `design-os/docs/brand-manual.md` |
| Data behind the live page | `design-os/src/lib/brand-tokens.ts` |
| Live page | `design-os` → `/brand` |

---

## Known divergences (2026-08-14)

Recorded so nobody "fixes" the manual toward the wrong source:

1. **The `nymos-design-system` skill is stale.** `~/.claude/skills/nymos-design-system/references/tokens.md`
   declares primary `#00A8A8` (teal), secondary mint `#25D89B`, accent coral `#FF6A48`, and neutrals as a
   custom grey ramp. The shipped tokens use emerald `#10b981`, teal `#14b8a6`, purple `#6c5ce7`, slate.
   This manual follows the shipped tokens.
2. **Design OS product tokens are an approximation.** `product*/design-system/colors.json` says
   `teal / emerald / coral / slate` with DM Sans — that drives the prototype screens in this repo, not
   the product. The product is Geist + green-primary (§4–5).
3. **Status chips do not invert in dark mode.** `dark.css` keeps `Status*Bg` at the 50 step and
   `Status*Text` at 700, so a status chip stays a light tinted chip on a dark surface. Deliberate or not,
   it is what ships — documented here rather than silently corrected.
4. **The Style Dictionary tokens are stale.** `frontend/src/styles/tokens/{light,dark}.css` still
   declare `slate-900 #0f172a` as the dark background and Plus Jakarta Sans. The app reads
   `theme-palette.css` and loads Geist, so §4–5 follow those (2026-12-01).
