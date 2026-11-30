# PROMPT — Add a new **3D** homepage design to an existing site

> Paste everything below the line into the AI. Send the accompanying **zip** (or the project folder) together with the prompt so it can see the existing patterns.

---

## 0) Your assignment (decide before sending)

| Field | Value | Notes |
|---|---|---|
| ASSIGNED FILE STEM | `design-6` | Give **AI #1 → `design-6`** and **AI #2 → `design-7`** so they don't collide. Use this stem **exactly** everywhere below. |
| CSS PREFIX | `x6-` | Give **AI #1 → `x6-`** and **AI #2 → `x7-`**. Prefix **every** class and keyframe name with it. |
| DESIGN NAME | invent one (2 words) | Shown in the design switcher, e.g. "Liquid Chrome". |

Replace `<STEM>` with your stem and `<PREFIX>` with your prefix throughout.

---

## 1) The task

You are adding **ONE** new homepage design to a small **static** website for a consulting firm called **A&A Consulting Group**. The project already contains 5 full-page designs that share **identical content** but look completely different. Add **ONE more, in a brand-new visual direction**, and make its centrepiece a **really cool 3D element**.

The site is plain **HTML + CSS + vanilla JS** — **no frameworks, no build step, no npm, no bundler**. Keep it that way.

## 2) Deliverables (exactly these)

1. **`<STEM>.html`** — the full page.
2. **`assets/css/<STEM>.css`** — its stylesheet (own file, linked from the HTML).
3. **One line** to paste into the `DESIGNS` array inside `assets/js/switcher.js`.
4. A **2-sentence note** explaining the 3D technique you used and how it degrades on mobile / `prefers-reduced-motion`.

Everything else must be **untouched** — do not edit any other file.

## 3) Non-negotiable rules

- **3D is mandatory** and must be a **hero-level centrepiece**, not a subtle shadow. It must look genuinely impressive *and* still read as premium and professional (no clichés, no cheesy spinning cubes, no gambling/cyberpunk vibes).
- **Allowed 3D techniques (pick the strongest):** pure **CSS 3D** (`transform-style: preserve-3d`, `perspective`, `@keyframes`), **2D canvas** animation, **WebGL/canvas**, or **Three.js via CDN** (`<script type="importmap">` or a CDN `<script>`). If you use a library, it must work from a CDN with no build step.
- **Performance & mobile:** the 3D must run smoothly on a phone. Cap devicePixelRatio, pause the animation when off-screen and when `prefers-reduced-motion: reduce` (provide a static fallback), and scale down/disable heavy effects on small screens.
- **Fully responsive.** It must look correct at **375px** width, **768px**, and desktop. Include a working **mobile nav** (hamburger → slide-down menu, closable with Escape / tap-outside).
- **Namespace everything.** Prefix **every** CSS class, id, and `@keyframes` name with your `<PREFIX>` so it can never collide with the other designs. Load **only your own** CSS file.
- **Add the shared switcher as the LAST line before `</body>`:**
  `<script src="assets/js/switcher.js"></script>`
- **Keep the bottom-right corner (~120px × 120px) clear** — a floating settings button lives there. Don't place content/CTA there.
- **Do NOT invent a logo.** Leave **two completely empty logo placeholders**: one top-left in the nav, one in the footer. Empty box only (a dashed border is fine) — **no icon, image, initials or text inside**.
- **Do NOT invent company facts.** No fake history, awards, certifications, statistics, headcount, client names or contact details. Use bracketed placeholders: `[email address]`, `[phone number]`, `[office address]`.
- **Contact form** must be a working front-end structure: client-side validation, a success message, no backend. The field ids/names must be exactly `name`, `email`, `phone`, `message`.
- **Accessible:** semantic landmarks (`header`/`nav`/`main`/`section`/`footer`), real heading order, `alt` text, visible focus styles, `aria-expanded`/`aria-controls` on the mobile menu toggle, and a `prefers-reduced-motion` guard.
- **SEO basics:** meaningful `<title>`, `<meta name="description">`, Open Graph tags, and viewport meta.

## 4) Content — reuse this copy **verbatim** (it is shared across every design)

Brand name: **A&A Consulting Group**

**Nav links (in this order):** Home · About Us · Services · Why Choose Us · Contact — plus a **"Get in Touch"** button that links to `#contact`.
Section ids must be exactly: `#home`, `#about`, `#services`, `#why-us`, `#contact`.

**Hero**
- Eyebrow: `A&A Consulting Group`
- Headline: **`Strategic Solutions. Sustainable Growth.`**
- Lead: `A&A Consulting Group is a professional consulting partner helping organisations navigate complexity, sharpen strategy and unlock durable, long-term growth. We combine rigorous analysis with practical execution to deliver measurable results.`
- Primary button: **`Get in Touch`** (→ `#contact`). Secondary button: `Our Services` (→ `#services`).

**About Us**
- Eyebrow: `About Us` · Title: `A trusted partner in strategic consulting`
- Sub: `We work alongside leadership teams as a trusted advisor — bringing clarity to complex decisions and turning strategy into practical, measurable outcomes.`
- **Who We Are:** `A&A Consulting Group is a professional consulting firm dedicated to helping businesses clarify their direction, strengthen their financial foundations and execute with confidence. We combine analytical rigour with a genuinely practical approach, so recommendations are not only sound on paper but achievable in practice.`
- **Our Mission:** `To provide clear, practical and high-quality advisory that empowers our clients to make better strategic decisions and build resilient, high-performing organisations.`
- **Our Vision:** `To be recognised as a dependable consulting partner known for integrity, insight and lasting client relationships built on trust.`
- **Our Values** (4 bullets): `Integrity in every engagement` · `Excellence in every deliverable` · `Partnership with every client` · `Accountability for every outcome`

**Our Services**
- Eyebrow: `Our Services` · Title: `Advisory built around your objectives`
- Sub: `A focused set of consulting services designed to support growth, performance and long-term resilience. Every engagement is tailored to your context.`
- Six cards (title — description), each with a subtle icon:
  1. **Business Consulting** — `Structured analysis of your operations, market position and performance to identify practical opportunities for improvement.`
  2. **Financial Consulting** — `Support for financial planning, forecasting and performance management that strengthens decision-making and capital discipline.`
  3. **Strategic Planning** — `Clear, actionable strategy roadmaps that align vision, priorities and resources around measurable long-term goals.`
  4. **Business Development** — `Growth-focused support for market expansion, partnerships and revenue opportunities grounded in real demand.`
  5. **Corporate Advisory** — `Independent guidance on governance, structure and key corporate decisions, delivered with objectivity and discretion.`
  6. **Management Consulting** — `Practical support for leadership, operating models and change initiatives that improve efficiency and team performance.`

**Why Choose Us**
- Eyebrow: `Why Choose Us` · Title: `The difference is in how we work`
- Sub: `We combine analytical rigour with a genuine commitment to our clients' success — building relationships that last well beyond a single engagement.`
- Button: `Start a Conversation` (→ `#contact`)
- Five items: **Professional Approach** (`A disciplined, transparent methodology applied consistently across every engagement.`) · **Strategic Thinking** (`We look beyond the immediate challenge to the wider strategic picture.`) · **Client-Focused Solutions** (`Recommendations tailored to your objectives, constraints and market reality.`) · **Commitment to Excellence** (`High standards in analysis, communication and delivery on every project.`) · **Long-Term Business Relationships** (`We aim to be a trusted partner for the long term, not just a one-off provider.`)

**Contact Us**
- Eyebrow: `Contact Us` · Title: `Let's discuss your next move` · Sub: `Tell us about your objectives and we will respond as soon as possible.`
- Details (placeholders): Email `[email address]` · Phone `[phone number]` · Office `[office address]`
- A **Google Maps placeholder** block (visibly a placeholder, with a comment showing where to drop a real `<iframe>`).
- Form fields: **Name**, **Email**, **Phone**, **Message** + a **`Send Message`** button.

**Footer**
- Empty logo placeholder · name `A&A Consulting Group` · tagline `A professional consulting partner delivering strategic, financial and management advisory for sustainable growth.`
- Columns: **Quick Links** (Home, About Us, Services, Why Choose Us, Contact) · **Contact** (`[email address]`, `[phone number]`, `[office address]`) · **Follow Us** (LinkedIn, X, Facebook, Instagram — links can be `#`).
- Bottom bar: `© <current year> A&A Consulting Group. All rights reserved.` + `Privacy Policy · Terms of Use`.

> You may reorganise the **layout** however you like — you may not change the **words** above or invent new facts.

## 5) Design direction

- Overall feel: **modern, premium, professional** — like a top-tier international consulting firm. Elegant, confident, generous whitespace, strong typographic hierarchy.
- It must be **clearly different** from the 5 existing directions:
  1. **Executive Navy** — premium corporate, deep navy + white + metallic gold.
  2. **Editorial Ivory** — light magazine/editorial, serif headlines, hairline rules.
  3. **Midnight Glass** — dark glassmorphism, emerald accents, frosted panels.
  4. **Grid Bold** — Swiss/brutalist, black & white, heavy type, hard grid.
  5. **Orbit 3D** — dark, CSS-3D wireframe "orb" + particle canvas, cyan/gold.
- Pick a **fresh** angle that still suits a serious consulting brand (e.g. sculptural 3D typography, a WebGL shader background, an interactive 3D globe/network, liquid-metal morphing shapes, generative line-art, depth-layered parallax — your call).
- **No** bright/toy colours, cartoon graphics, or cluttered layouts. Aim for "expensive and internationally competitive".

## 6) Technical conventions

- Standalone page: one `<link rel="stylesheet" href="assets/css/<STEM>.css" />` (no other CSS), fonts from Google Fonts via `<link>` (your choice — e.g. Playfair Display, Inter, Space Grotesk, Sora, Manrope…).
- Vanilla JS only, inline at the end of the page (plus the switcher script). No jQuery, no bundlers.
- Use CSS custom properties for your palette/type/sizing tokens.
- Images, **if any**, must use this generator URL pattern (URL-encode the prompt):
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt={prompt}&image_size={image_size}`
  where `image_size` ∈ `square_hd | square | portrait_4_3 | portrait_16_9 | landscape_4_3 | landscape_16_9`. Keep imagery tasteful/corporate and add `loading="lazy"` + dimensions. (You may skip images entirely and go full 3D/typographic.)

## 7) Register it in the switcher

Open `assets/js/switcher.js`, find the `DESIGNS` array, and add **one** object **before** the closing `];`, appending it as a new item:

```js
{ file: "<STEM>.html", name: "<Your Design Name>", note: "3D \u00b7 <short note>", swatch: ["<bg hex>", "<accent hex>"] },
```

Example:
```js
{ file: "design-6.html", name: "Liquid Chrome", note: "3D \u00b7 WebGL", swatch: ["#0b0d12", "#c8ccd6"] },
```

(The `swatch` array is just `[backgroundColour, accentColour]` used for the little preview chip.)

## 8) Output format

Reply with, in this order:
1. **`<STEM>.html`** — full file contents in one code block.
2. **`assets/css/<STEM>.css`** — full file contents in one code block.
3. **switcher.js line** — the exact line to add.
4. **Notes** — 2 sentences: the 3D technique + how it behaves on mobile and with reduced motion.

Do not output partial code, do not use "…" to skip sections, and do not change the shared copy.
