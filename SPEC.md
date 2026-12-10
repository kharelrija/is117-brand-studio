# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: BRAND-001 merged into `main`; final automated checks passed.
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: Merged in [PR #2](https://github.com/kharelrija/is117-brand-studio/pull/2), closing Issue #1.
- Next small decision: None for BRAND-001; choose the next cycle later.

## Product boundary

The product is the same white T-shirt throughout the comparison. The storefront offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence.

Keep product facts stable between directions. Do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. The secondary card provides a contrasting need to check that same page. Both remain hypotheses, not validated customer research.

| Tiny card                             | Primary audience                                                       | Secondary audience                                                             |
| ------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Person in a concrete situation        | A shopper looking online for an everyday white T-shirt.                | A college student shopping for a versatile basic on a limited clothing budget. |
| Goal or meaning they seek             | Find a timeless everyday basic and understand what the product offers. | Find an everyday item that offers reasonable value.                            |
| Concern before choosing               | Vague sustainability claims and unclear product information.           | Whether the product details and price make sense for their budget.             |
| What the page should help them decide | Whether the product fits their needs using clear, honest information.  | Whether the product is worth considering based on the available information.   |
| Evidence or assumption                | Assumption; not validated                                              | Assumption; not validated                                                      |

## Early brand brief

| Decision                            | Agreement                                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand name                          | EVERTHREAD                                                                                                                                       |
| One-sentence promise                | EVERTHREAD makes choosing everyday essentials simpler through timeless design and clear, honest product information.                             |
| Primary archetype                   | The Sage                                                                                                                                         |
| Three voice traits                  | Thoughtful, honest, minimal                                                                                                                      |
| One example line in this voice      | “Less noise. More meaning. Everyday essentials made simple.”                                                                                     |
| Learner's predicted audience effect | Clear product information and restrained claims may help visitors feel more informed and confident. This is a prediction, not a measured result. |

## Visual decision

The selected visual direction is Modernist because it best matches EVERTHREAD's thoughtful, honest, and minimal personality.

The design should use a clear grid, functional hierarchy, restrained typography, and purposeful spacing. The intended effect is a calm, easy-to-understand shopping experience. A risk is that the design may appear too plain or generic.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | Brand message: “Less noise. More meaning. Everyday essentials made simple.”                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Modernist preview, reference, and annotations     | Modernist direction selected. Grid, hierarchy, and restrained typography are reflected in the implementation. Reference: Swiss Style / International Typographic Style — [Poster House, “The Swiss Grid”](https://www.posterhouse.org/exhibition/the-swiss-grid/) and [Swiss National Library, “The International Style 1950–1970”](https://www.nb.admin.ch/en/the-international-style-1950-1970). Annotation: EVERTHREAD borrows its grid, precise type, and plain presentation of information, which supports the Sage promise of clear, honest product facts. |
| Postmodernist preview, reference, and annotations | Alternative direction considered. Layering, contrast, and expressive typography are described in the studio page. Reference: the Memphis Group — [Vitra Design Museum, “Memphis: 40 Years of Kitsch and Elegance”](https://design-museum.de/en/exhibitions/detailpages/memphis-40-years-of-kitsch-and-elegance.html). Annotation: bright colors, playful shapes, and rule-breaking would grab attention but compete with the product facts, so it was not chosen for a minimal, honest brand.                                                                    |
| Chosen direction and reason                       | Modernist — best matches EVERTHREAD's thoughtful, honest, and minimal personality.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Original SVG logo                                 | EVERTHREAD serif wordmark; deep olive lettering; no decorative symbol.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Monochrome and small-size variants                | Same SVG is used for the small-size and monochrome presentations in the style guide.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Logo review at actual use size                    | Reviewed in the storefront header.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Shared palette, typography, spacing, and assets   | Warm ivory `#F7F5EF`, deep olive `#394333`, muted olive `#B0B39A`, soft neutral `#EAE9DF`, muted gray `#62685F`; Georgia serif display typography and system sans-serif body typography. Shared stylesheet and wordmark asset. Product image: an AI-generated, photo-style image supplied by the learner (`public/assets/everyday-tee.jpg`), labeled as AI-generated on the page; the “100% cotton” text on its pictured label is not a verified claim. The original SVG stays as a small flat sketch.                                                           |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone.

Learner-chosen applications. Do not count required size selection or validation by itself as a persuasion principle.

| Principle   | Actual copy or interaction                                                                                           | Visitor benefit / factual support                                                                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reciprocity | "Care tip" in the product facts: "Keep whites white: wash cold with similar colors and skip high heat in the dryer." | Free, practical advice that is useful whether or not the visitor adds the shirt. It is general laundry guidance, not a claim about this shirt's fabric.                      |
| Liking      | Product copy: "No big promises. Just a plain white tee, described honestly."                                         | The primary shopper distrusts vague sustainability claims. Plain, modest wording with no big promises matches their values and builds trust they can check against the page. |

Do not invent social proof, scarcity, authority, or product facts.

## BRAND-001 — first branded storefront and live style guide

**Scope:** Turn the working neutral storefront into EVERTHREAD's first coherent branded page. Keep the existing size selector and demo bag usable. Do not add checkout or unrelated future features.

### Implementation progress

- EVERTHREAD wordmark created as an original SVG.
- Shared color and typography tokens updated in `public/styles.css`.
- Storefront branding and product-page messaging updated in `public/index.html`.
- Live style guide updated in `public/styleguide.html`.
- Studio page updated in `public/studio.html`.
- Navigation logo size adjusted through the shared `.wordmark` CSS rule.
- Existing demo-bag and size-selection functionality retained in the HTML.

### Keep when

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare Modernist and Postmodernist thinking using the same content and real source links.
- The selected SVG logo works at small size and in one color.
- The storefront and live style guide share CSS variables, typography, components, and assets.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard and mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository.
- Agreed decisions and actual evidence are saved here.
- The learner approves keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                                            | Issue / PR                                                                                                                                          | Actual checks and observations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | `public/index.html`, `public/styleguide.html`, `public/studio.html`, `public/styles.css`, `public/assets/wordmark.svg`, `LEARNING.md`, `SPEC.md` | GitHub Issue #1 (closed); feature branch `feature/brand-001-everthread`; merged in [PR #2](https://github.com/kharelrija/is117-brand-studio/pull/2) | Final branded checks passed: formatting, lint, 7 server tests, and 10 browser tests. A failing development test revealed a broken shirt SVG and a stock photo of another company's shirt; both were restored to the original asset and the test then passed. Learner's phone view (iPhone 16 Pro Max, 440 × 956): single column, shirt above text, nav moves under the logo, text readable, no sideways scrolling, demo bag count worked. Learner's keyboard check: a visible focus outline moved through links and buttons with Tab, and a size could be chosen and added to the demo bag with Enter, without a mouse. On a phone the image and large headline fill the first screen, so price and sizes need a scroll; learner kept this because the page reads clearly and the calm layout fits the brand. |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.
