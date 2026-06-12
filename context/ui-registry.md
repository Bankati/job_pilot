# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Layout

**Navbar** — `components/layout/Navbar.tsx`
```
header: w-full bg-surface border-b border-border
container: max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between
logo icon: w-9 h-9 rounded-[10px] — gradient via style prop (accent → accent-deepest)
logo text: text-[19px] font-bold leading-7 text-text-darkest
nav links: text-sm font-medium text-text-dark hover:text-accent
CTA button: px-4 py-2 bg-overlay-dark text-white text-sm font-medium rounded-lg
```

**Footer** — `components/layout/Footer.tsx`
```
footer: bg-surface border-t border-border py-8 px-6
container: max-w-[1440px] mx-auto flex items-center justify-between
logo icon: w-8 h-8 rounded-[8px] — gradient via style prop (accent → accent-deepest)
nav links: text-sm text-text-secondary hover:text-text-primary
copyright: text-xs text-text-muted
```

### Homepage

**Hero** — `components/homepage/Hero.tsx`
```
section: bg-background pt-20 pb-0 px-6
badge: inline-flex px-3 py-1 rounded-full bg-accent-muted border border-accent-light
badge text: text-xs font-medium text-accent
headline: text-5xl font-bold leading-[1.15] text-text-primary tracking-tight
subtitle: text-base text-text-secondary leading-relaxed max-w-lg mx-auto
primary CTA: px-5 py-2.5 bg-overlay-dark text-white text-sm font-medium rounded-lg
secondary CTA: px-5 py-2.5 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg
screenshot card: rounded-t-2xl border border-b-0 border-border shadow-[0px_8px_40px_rgba(0,0,0,0.08)]
```

**HowItWorks** — `components/homepage/HowItWorks.tsx`
```
section: bg-surface py-28 px-6
grid: grid grid-cols-2 gap-20 items-center
feature label (success): inline-flex px-3 py-1 rounded-full bg-success-lightest — text-xs font-medium text-success-foreground
feature label (accent): inline-flex px-3 py-1 rounded-full bg-accent-muted — text-xs font-medium text-accent
feature heading: text-[32px] font-semibold text-text-primary leading-tight
feature subheading: text-sm font-semibold text-text-primary
feature body: text-sm text-text-secondary leading-relaxed
image card: rounded-2xl border border-border shadow-[0px_4px_24px_rgba(0,0,0,0.06)] overflow-hidden
check icon wrapper: w-5 h-5 rounded-full bg-success-lightest flex items-center justify-center
```

**Features** — `components/homepage/Features.tsx`
```
testimonial section: bg-surface-secondary py-24 px-6
quote text: text-[19px] font-medium text-text-primary leading-relaxed
attribution name: text-sm font-semibold text-text-primary
attribution role: text-sm text-text-muted
CTA section: py-24 px-6 — gradient via style prop (accent → accent-deepest at 135deg)
CTA heading: text-4xl font-bold text-white leading-tight
CTA subtitle: text-base color rgba(255,255,255,0.8)
CTA primary btn: px-6 py-3 bg-white text-text-primary text-sm font-semibold rounded-lg
CTA secondary btn: px-6 py-3 text-white text-sm font-semibold rounded-lg — border via style prop
```
