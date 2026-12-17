# loyallmenu — Restaurant Technology Website

**Your Business. A Better Digital Experience.**

A production-ready restaurant technology marketing website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

loyallmenu showcases four restaurant technology solutions: Digital Menu, Digital Loyalty Card, Menu + Loyalty Combo, and Full Business Website.

---

## 1. Technology Stack

| Technology | Implementation |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (Strict Mode) |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Validation | Zod |
| Icons | Lucide React |
| Typography | Plus Jakarta Sans (Display), Inter (Body) |

### Design System

The website uses a consistent design system with the following colour tokens:

| Token | Colour | Purpose |
|---|---|---|
| Warm Ivory | `#F7F6F1` | Primary background |
| White | `#FFFFFF` | Cards and surfaces |
| Deep Forest Green | `#173B31` | Primary brand colour |
| Charcoal | `#202421` | Primary text |
| Muted Amber | `#D99A58` | Accent colour |
| Borders | `#E7E8E2` | Dividers and borders |
| Muted Ink | `#575D58` | Secondary text (WCAG AA contrast target) |

**Typography:** Plus Jakarta Sans for headings and Inter for body content, both loaded through `next/font/google`.

**Motion:** Framer Motion is configured using `<MotionConfig reducedMotion="user">`, alongside lightweight CSS micro-interactions to respect user motion preferences.

**Validation:** Shared Zod schemas validate enquiry submissions on both the client and `POST /api/enquiries`.

---

## 2. Website Routes & Features

### Main Website

| Route | Purpose |
|---|---|
| `/` | Complete homepage and product overview |
| `/solutions` | Overview and comparison of all four packages |
| `/pricing` | INR pricing, Combo savings, comparison table, and FAQs |
| `/about` | Company story, mission, vision, principles, and optional team grid |
| `/contact` | Enquiry form and business contact channels |

### Product Detail Pages

| Route | Product |
|---|---|
| `/solutions/digital-menu` | Digital Menu |
| `/solutions/loyalty-card` | Digital Loyalty Card |
| `/solutions/menu-loyalty-combo` | Menu + Loyalty Combo |
| `/solutions/business-website` | Full Business Website |

The flagship Menu + Loyalty Combo page includes a seven-step customer journey and verified-purchase architecture.

### Legal & Technical Routes

| Route | Purpose |
|---|---|
| `/privacy` | Privacy Policy |
| `/terms` | Terms and Conditions |
| `/cancellation` | Subscription and Cancellation Policy |
| `/sitemap.xml` | Automatically generated XML sitemap |
| `/robots.txt` | Automatically generated robots file |
| `/api/enquiries` | Enquiry submission API |

### Homepage Sections

The homepage includes:

1. Hero section with an interactive three-device interface composition.
2. Trust and brand principles.
3. Four product showcases.
4. Interactive Demo Centre with Demo A, B, and C.
5. Five-step How It Works section.
6. Pricing grid and comparison table.
7. Why loyallmenu section.
8. Fourteen-item FAQ accordion.
9. Final conversion-focused CTA.

---

## 3. Installation & Local Development

### Prerequisites

- Node.js 20+
- npm 10+

### Step 1 — Install Dependencies

```bash
npm install
```

### Step 2 — Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Configure the appropriate values in `.env.local`.

No fake phone numbers, email addresses, or social media URLs are hardcoded. When contact variables are blank, the website displays an honest pending-configuration notice.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical public URL, `https://loyallmenu.vercel.app`. No trailing slash. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public business email address |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | Public business phone number |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | WhatsApp number using international digits only, e.g. `9198XXXXXXXX` |
| `NEXT_PUBLIC_BUSINESS_HOURS` | Optional | Business hours displayed on the website |
| `NEXT_PUBLIC_OFFICE_ADDRESS` | Optional | Business street address |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional | Full HTTPS Instagram profile URL |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Full HTTPS LinkedIn profile URL |
| `NEXT_PUBLIC_X_URL` | Optional | Full HTTPS X profile URL |
| `ENQUIRY_STORAGE_MODE` | Optional | Storage mode: `file`, `webhook`, or `file+webhook`. Default: `file`. |
| `ENQUIRY_WEBHOOK_URL` | Optional | Server-side webhook destination for validated enquiries |
| `ENQUIRY_WEBHOOK_SECRET` | Optional | Bearer token used for webhook authentication |

**WhatsApp configuration:** Use the international number without `+`, spaces, or other symbols. Configuring this variable enables direct WhatsApp CTAs and post-submission handoff links.

### Step 3 — Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Step 4 — Validate & Build for Production

Run the following commands:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

These commands perform type checking, linting, production compilation, and production server startup.

---

## 4. Content Management — Single Source of Truth

All core business content is centralised inside:

```text
src/config/
```

This configuration-driven architecture prevents duplicated content and inconsistent information across the website.

### Configuration Files

| File | Responsibility |
|---|---|
| `pricing.ts` | Package prices, setup fees, monthly fees, and Combo savings |
| `products.ts` | Product descriptions, features, and customer journeys |
| `comparison.ts` | Product comparison matrix |
| `faq.ts` | FAQ questions and answers |
| `brand.ts` | Brand messaging, metadata, and legal review configuration |
| `navigation.ts` | Header navigation and footer links |
| `about.ts` | Company story, team information, and verified testimonials |
| `demo-data.ts` | Interactive demo sample records |
| `contact.ts` | Contact and social details from environment variables |

### 4.1 Update Pricing

Edit:

```text
src/config/pricing.ts
```

The central pricing configuration manages:

- `setupFeeInr`
- `monthlyFeeInr`

Changes automatically flow into product sections, detail pages, pricing cards, comparison tables, structured data, and the Combo savings calculation through `getComboSavings()`.

**Important:** Never hardcode prices inside individual components. Always use the central configuration.

### 4.2 Update Products

Edit:

```text
src/config/products.ts
```

Use this file to update product descriptions, features, and customer journeys.

### 4.3 Update Product Comparisons

Edit:

```text
src/config/comparison.ts
```

All product comparison information should remain centralised in this file.

### 4.4 Update FAQs

Edit:

```text
src/config/faq.ts
```

Manage the questions and answers displayed throughout the website.

### 4.5 Update Brand & SEO Information

Edit:

```text
src/config/brand.ts
```

Manage brand messaging and website metadata.

### 4.6 Update Navigation

Edit:

```text
src/config/navigation.ts
```

Manage website navigation and footer links.

### 4.7 Update About Page

Edit:

```text
src/config/about.ts
```

Configure the company story, team information, and testimonials.

**Testimonial integrity:** `TestimonialsSection` renders nothing until real, verified entries are added to `VERIFIED_TESTIMONIALS`.

### 4.8 Update Interactive Demo Data

Edit:

```text
src/config/demo-data.ts
```

The interactive demos use fictional sample outlets:

- Kaveri Kitchen
- Roast & Co.

These records are for demonstration purposes only and do not represent actual customers.

### 4.9 Update Contact & Social Details

Edit:

```text
.env.local
```

Contact settings are read through:

```text
src/config/contact.ts
```

---

## 5. Enquiry System & API

The website provides an enquiry system through:

```text
POST /api/enquiries
```

### API Capabilities

The endpoint includes:

- Shared Zod schema validation.
- Input sanitisation.
- Same-origin request verification.
- Honeypot protection.
- Request timing checks.
- Rate limiting.
- File-based persistence.
- Optional webhook forwarding.

### Supported Storage Modes

| Mode | Behaviour |
|---|---|
| `file` | Appends enquiries as JSONL records to `./data/enquiries.jsonl` |
| `webhook` | Forwards validated enquiries to a configured webhook |
| `file+webhook` | Stores enquiries locally and forwards them to a webhook |

Configure the storage mode using:

```env
ENQUIRY_STORAGE_MODE=file
```

For webhook forwarding:

```env
ENQUIRY_STORAGE_MODE=webhook
ENQUIRY_WEBHOOK_URL=https://your-webhook-url
ENQUIRY_WEBHOOK_SECRET=your-secret
```

The webhook secret is sent through:

```text
Authorization: Bearer <secret>
```

Never expose the webhook secret through client-side code or public environment variables.

---

## 6. Production Deployment

### Supported Hosting Platforms

The website can be deployed using standard Next.js production builds on:

- Vercel.
- Netlify.
- Node.js hosting platforms.

### Standard Deployment

Run:

```bash
npm run build
npm run start
```

Configure all required environment variables in your hosting provider's dashboard.

### Important: Serverless Storage

Platforms such as Vercel use ephemeral local filesystems for serverless functions.

Therefore, the default file-based enquiry storage should not be treated as persistent production storage on these platforms.

For serverless deployment, configure:

```env
ENQUIRY_STORAGE_MODE=webhook
ENQUIRY_WEBHOOK_URL=https://your-persistent-webhook
```

Alternatively, replace:

```text
src/lib/submissions.ts
```

with an appropriate database or email-provider integration.

**Never rely exclusively on local filesystem storage for persistent customer enquiries on ephemeral serverless infrastructure.**

### Rate Limiting at Scale

Current implementation:

```text
src/lib/rate-limit.ts
```

The rate limiter uses an in-memory sliding window, suitable for a single Node.js instance.

For multi-instance or serverless deployments, replace it with shared storage such as:

- Redis.
- Upstash Redis.

This ensures rate-limit state can be shared across application instances.

### Security Headers & Clickjacking Protection

The current `next.config.ts` includes:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`
- `Permissions-Policy`

For standalone production hosting outside embedded preview iframes, add:

```text
X-Frame-Options: SAMEORIGIN
```

Also configure a suitable Content Security Policy:

```text
Content-Security-Policy: frame-ancestors 'self'
```

Verify the complete policy against your actual deployment requirements before enabling it.

---

## 7. Legal & Compliance

The website includes three legal pages:

| Route | Document |
|---|---|
| `/privacy` | Privacy Policy |
| `/terms` | Terms and Conditions |
| `/cancellation` | Subscription and Cancellation Policy |

These documents must be reviewed by an appropriate business or legal advisor before commercial launch.

After the review is complete, remove:

```text
legalReviewNote
```

from:

```text
src/config/brand.ts
```

Do not remove the review note until the legal pages have been properly reviewed and finalised.

---

## 8. Production Readiness Checklist

Before launching loyallmenu publicly, verify the following:

### Website & Branding
- [ ] Verify the brand name and messaging.
- [ ] Review all product descriptions and claims.
- [ ] Verify navigation and footer links.
- [ ] Check all four product detail pages.
- [ ] Verify About page content.

### Pricing & Products
- [ ] Confirm setup fees and monthly prices.
- [ ] Verify Combo savings calculations.
- [ ] Review the comparison matrix.
- [ ] Test all pricing CTAs.
- [ ] Confirm that no unsupported benefits are advertised.

### Contact & Enquiries
- [ ] Configure official email and phone number.
- [ ] Configure and test WhatsApp.
- [ ] Verify social media links.
- [ ] Test enquiry form validation.
- [ ] Test webhook delivery or persistent storage.
- [ ] Verify rate limiting and spam protections.

### Security & Deployment
- [ ] Configure production environment variables.
- [ ] Verify HTTPS.
- [ ] Configure persistent enquiry storage.
- [ ] Review security headers.
- [ ] Verify production build.
- [ ] Test responsive layouts on physical devices.

### Legal
- [ ] Review Privacy Policy.
- [ ] Review Terms and Conditions.
- [ ] Review Cancellation Policy.
- [ ] Finalise legal review configuration.

---

## 9. Project Architecture Principles

The loyallmenu website follows these core engineering principles:

1. **Single Source of Truth:** Centralised configuration for pricing, products, FAQs, and brand information.
2. **Type Safety:** Strict TypeScript configuration.
3. **Validated Inputs:** Shared Zod schemas across frontend and backend.
4. **Performance:** Next.js App Router and optimised production builds.
5. **Accessible Motion:** Respect for reduced-motion preferences.
6. **Security:** Server-side validation, sanitisation, origin verification, and rate limiting.
7. **Scalability:** Replaceable persistence and rate-limiting layers.
8. **Maintainability:** Reusable components and centralised business configuration.

---

**loyallmenu**

*Your Business. A Better Digital Experience.*

A unified digital experience for restaurants and businesses through digital menus, customer loyalty solutions, integrated packages, and professional business websites.
