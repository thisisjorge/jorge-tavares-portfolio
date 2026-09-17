# CODEX_CONTINUE.md

## Handoff — Jorge Tavares Portfolio

This is a continuation task.

Another AI already completed the redesign and most of the visual polish of this repository.

**DO NOT start over.**
**DO NOT redesign the site again.**
**DO NOT discard the current working tree.**
**DO NOT reset, restore, clean, or checkout away existing changes.**

The current working tree is the approved base.

---

# 1. FIRST ACTIONS

Before changing any file:

```bash
git status
git diff --stat
git diff
```

Then inspect any existing QA / temporary scripts already present in the repository.

Do not treat uncommitted files as garbage. They may contain approved work from previous agents.

If useful, create a safe checkpoint before continuing, but preserve all current changes.

---

# 2. CURRENT STATE

The portfolio has already gone through:

- visual redesign;
- typography improvements;
- hierarchy improvements;
- readability improvements;
- selective Liquid Glass;
- motion polish;
- project polish;
- Lab redesign/polish;
- desktop responsiveness work;
- Lab 03-specific desktop fitting work;
- favicon work;
- browser QA.

The current visual direction is **approved**.

The site should remain:

- technical;
- editorial;
- precise;
- dark graphite / warm white;
- lilac as accent;
- modern but restrained;
- not AI-slop;
- not generic SaaS;
- not another redesign.

---

# 3. ABSOLUTE SAFETY RULE — READ ONLY

Do **NOT** modify any of the following:

- n8n;
- n8n workflows;
- workflow nodes;
- workflow prompts;
- webhook URLs;
- payloads;
- schemas;
- field names;
- request structure;
- response structure;
- response parsing;
- HTTP methods;
- headers;
- timeouts;
- retries;
- fallbacks;
- Supabase;
- database;
- migrations;
- queries;
- functional API routes;
- `.env`;
- secrets;
- authentication;
- infrastructure;
- external providers;
- Gemini/provider configuration;
- external integrations.

Treat all of the above as **READ-ONLY**.

If you notice a possible improvement in these areas:

**DO NOT CHANGE IT.**
Mention it only in the final report.

---

# 4. MAIN REMAINING TASKS

The redesign itself is done.

Your job is final engineering / QA polish.

Priority order:

1. improve the 3 Labs on mobile;
2. reproduce and fix inconsistent vertical positioning while navigating between Labs;
3. preserve the already-approved desktop layouts;
4. re-test Lab 03 desktop fitting;
5. regression-test all 3 Labs;
6. typecheck / lint / build.

---

# 5. MOBILE QA — ALL 3 LABS

Audit:

- Lab 01 — Lead Qualification
- Lab 02 — Support Triage
- Lab 03 — Automation Visualizer

Test at least:

- 360x800
- 375x812
- 390x844
- 412x915
- 430x932
- 768x1024

Also resize continuously between breakpoints.

Do not stop at:

> "No horizontal overflow."

Evaluate the actual composition.

Inspect:

- breadcrumb;
- page title;
- description;
- status;
- stepper / pipeline;
- labels;
- inputs;
- selects;
- textarea;
- buttons;
- result panel;
- JSON / structured output;
- API contract disclosure;
- bottom links;
- fictional-data notice;
- loading state;
- error state;
- result state;
- touch targets;
- vertical spacing;
- sticky navbar;
- typography;
- line lengths.

The mobile version should feel intentionally designed for mobile, not like the desktop version stacked vertically.

---

# 6. MOBILE STEPPER / PIPELINE

Inspect the mobile presentation of progress / pipeline elements carefully.

Avoid:

- squeezed labels;
- microscopic copy;
- overlapping nodes;
- horizontal overflow;
- awkward vertical lines;
- excessive vertical height.

A mobile-specific visual treatment is allowed if necessary.

Do **NOT** change any functional state logic.

---

# 7. MOBILE FORMS

Inputs must remain comfortable to use.

Check:

- label readability;
- field height;
- spacing;
- textarea size;
- select size;
- CTA size;
- helper text;
- result readability.

Avoid tiny input fonts that can trigger unwanted browser zoom on mobile.

Preserve:

- `name`;
- values;
- handlers;
- payload;
- schemas;
- endpoint behavior.

---

# 8. CRITICAL BUG — LAB ROUTES SHIFT VERTICALLY

Before making changes, reproduce this behavior in the browser.

The bug is **NOT one isolated page**.

The problem is the visual inconsistency while navigating among:

- Lab 01
- Lab 02
- Lab 03

When switching routes, the composition appears at different vertical positions.

The intended behavior:

> Lab 01 → Lab 02 → Lab 03 → Lab 01 should feel like changing the experiment, not loading three differently-positioned page templates.

---

# 9. MEASURE BEFORE FIXING

For every Lab route transition, measure:

```js
window.scrollY
```

and `getBoundingClientRect().top` for:

- `main`;
- Lab breadcrumb;
- Lab page header/title block;
- Lab workspace / main experiment frame.

Determine whether the cause is:

- scroll restoration;
- browser-preserved scroll position;
- focus movement;
- hash navigation;
- remounting;
- inconsistent margins;
- inconsistent padding;
- different breadcrumb shell;
- different header heights;
- different page shells;
- sticky navbar interaction;
- layout shift.

Do **NOT** guess.

---

# 10. REQUIRED NAVIGATION TESTS

Test real navigation, not only direct URL loads.

Run:

```text
HOME
→ LAB 01
→ LAB 02
→ LAB 03
→ LAB 01
```

Then:

```text
LAB 03
→ LAB 02
→ LAB 01
→ LAB 03
```

Then:

```text
LAB 01
→ LAB 03
→ LAB 02
```

Test at:

- 1920x1080
- 1440x900
- 390x844

The user should not perceive a Lab randomly starting dozens of pixels higher or lower.

---

# 11. SCROLL FIX RULES

If the cause is scroll restoration / route scroll behavior:

fix it in a localized and appropriate way for Lab routes.

Avoid hacks such as:

```js
setTimeout(...)
```

repeated `window.scrollTo(...)`,
aggressive `scrollIntoView()`,
or long animated scrolling.

Do not change global site scroll behavior unless absolutely necessary.

---

# 12. LAB SHELL CONSISTENCY

Inspect whether all Lab routes use the same structural rules for:

- outer max-width;
- top padding;
- breadcrumb;
- page title/header;
- workspace spacing;
- bottom spacing;
- relationship to sticky navbar.

The internal Lab content may differ.

The invisible layout rulers should feel consistent.

Do not redesign Lab 01 or Lab 02.

Normalize only what is necessary to create route consistency.

---

# 13. LAB 03 — CURRENT DESKTOP CONTEXT

Lab 03 received extra attention because it is taller than the others.

Previous QA found approximately:

- 1920x1080: already fits;
- 1600x900: previously exceeded by ~138 px;
- 1440x900: previously exceeded by ~133 px;
- 1366x768: scroll is acceptable;
- mobile: naturally long; vertical scroll is acceptable.

Previous work investigated compacting Lab 03 specifically through:

- breadcrumb/header composition;
- pipeline height;
- controls height;
- unused space in the input column;
- textarea / JSON preview height;
- vertical gaps.

Preserve good Lab 03 desktop work that already exists.

Do **NOT** make it tall again.

Re-test:

- 1920x1080
- 1600x900
- 1440x900
- 1366x768
- 390x844

---

# 14. LAB 03 FUNCTIONALITY — READ ONLY

Do not change:

- workflow execution logic;
- `simulateError`;
- checkbox behavior;
- submit handler;
- request generation;
- API contract;
- workflow stages;
- result logic.

Presentation only.

---

# 15. LOADING / RESULT STABILITY

For all 3 Labs, inspect:

```text
INITIAL
→ LOADING
→ RESULT / ERROR
```

There should be no:

- kick;
- unexpected jump;
- sudden scroll;
- violent container resizing;
- result content appearing outside the intended area.

If visual stabilization is needed, prefer:

- shared containers;
- reserved space;
- sensible `min-height`;
- grid stability;
- opacity;
- transform;
- crossfade.

Do not alter integration behavior.

---

# 16. RESPONSIVENESS — REAL QA

Do not test only named breakpoints.

Resize continuously through:

- 430 → 768
- 768 → 1024
- 1024 → 1440

Look for intermediate widths that break composition.

A page that works exactly at breakpoints but breaks between them is still not responsive.

---

# 17. USE AVAILABLE TOOLS

If available, actively use:

- frontend-design;
- web-design-guidelines;
- Modern Web Guidance;
- Chrome DevTools;
- Playwright;
- accessibility / a11y tooling;
- Core Web Vitals tooling.

Do not merely mention them.

Use the browser.

Inspect:

- computed styles;
- layout;
- scroll;
- focus;
- overflow;
- CLS;
- console;
- network;
- sticky behavior.

---

# 18. DO NOT ADD NEW DESIGN IDEAS

This is final QA / polish.

Do not add:

- new sections;
- new cards;
- new backgrounds;
- new decorative components;
- more Liquid Glass;
- new hero concepts;
- extra animation systems;
- random badges;
- extra gradients;
- extra glows.

Do not reinvent.

Fix proven issues.

---

# 19. FUNCTIONAL REGRESSION

After visual changes, verify the 3 Labs.

Preserve exactly:

- URL;
- HTTP method;
- headers;
- payload;
- fields;
- schemas;
- response handling.

If n8n returns 504 / timeout again:

**DO NOT attempt to fix it.**

That external behavior existed previously and is outside the scope of this task.

---

# 20. FINAL QA

Run:

- typecheck;
- lint;
- build;
- browser navigation test;
- screenshots for desktop and mobile.

Compare all three Labs.

---

# 21. SUCCESS CRITERIA

When navigating among Labs, the user should feel:

> "I changed the experiment."

Not:

> "I loaded a different page template with a random vertical offset."

On mobile, the user should feel:

> "This interface was designed for a phone."

Not:

> "The desktop layout was simply stacked."

---

# 22. FINAL REPORT

Report objectively:

1. exact cause of the Lab route vertical inconsistency;
2. `scrollY` before/after representative route transitions;
3. header/workspace offsets before/after;
4. exact correction made;
5. mobile changes made;
6. viewports tested;
7. Lab 03 desktop status;
8. typecheck result;
9. lint result;
10. build result;
11. explicit confirmation:

```text
N8N NOT MODIFIED
BACKEND NOT MODIFIED
SUPABASE NOT MODIFIED
PAYLOADS NOT MODIFIED
SCHEMAS NOT MODIFIED
WEBHOOKS NOT MODIFIED
```

---

# FINAL RULE

Another AI already performed the redesign and heavy visual polish.

**DO NOT START OVER.**

Preserve the current state.

Act as the final frontend QA / engineering reviewer.

First reproduce.

Then measure.

Then fix.

Then reproduce again.

Do not wait for confirmation once you have understood the current working tree.
