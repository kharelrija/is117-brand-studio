# Conversation evidence

AI-assisted project record, not a transcript or grade. This file is public, so the learner reviewed it before committing.

- **Feature:** BRAND-001 — merged in [PR #2](https://github.com/kharelrija/is117-brand-studio/pull/2), closing Issue #1
- **Dates:** December 7 and December 9, 2026
- **Review status:** Learner reviewed this record for accuracy.

## Student-approved decisions

| Checkpoint        | Student contribution                                                                                                                                                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name        | Student approved — EVERTHREAD.                                                                                                                                                                                                                     |
| Brand promise     | Student approved — makes choosing everyday essentials simpler through timeless design and clear, honest product information.                                                                                                                       |
| Primary archetype | Student approved — The Sage.                                                                                                                                                                                                                       |
| Voice traits      | Student approved — thoughtful, honest, minimal.                                                                                                                                                                                                    |
| Brand line        | Student approved — “Less noise. More meaning. Everyday essentials made simple.”                                                                                                                                                                    |
| Audience          | Student approved the two persona hypotheses. These have not been validated through customer research.                                                                                                                                              |
| Visual direction  | Student selected Modernist because it best matches EVERTHREAD's thoughtful, honest, and minimal personality.                                                                                                                                       |
| Logo direction    | Student approved a simple and chic wordmark without a decorative symbol.                                                                                                                                                                           |
| Persuasion        | Student chose a reciprocity care tip and liking copy (“No big promises. Just a plain white tee, described honestly.”), for trust through honesty. The learner later softened this line from an earlier “We won't call it eco-friendly or perfect.” |
| Phone layout      | Student kept the large image and headline on phones because the page reads clearly and the calm layout fits the brand.                                                                                                                             |

## Checks and observations

- `npm run check` passed: formatting, lint, 7 server tests, and 10 browser tests.
- One actual test: the development test failed because the storefront no longer used the local `assets/white-shirt.svg`. That revealed a broken SVG and a stock photo of another company's shirt. The learner restored the original asset, and the test passed. This shows the page uses its own honest illustration; it does not prove customer demand or full accessibility.
- Learner's phone view (iPhone 16 Pro Max): single column, readable, no sideways scrolling, demo bag worked.
- Learner's keyboard check: a visible focus outline moved with Tab, and a size could be chosen and added with Enter.
- The learner also found that the studio page styles had been accidentally cut, and restored them from Git history.

## AI assistance

- On December 7, an AI coach helped draft persona descriptions, brand messaging, visual direction ideas, logo concepts, and the first branded pages. The student reviewed and approved the decisions above.
- On December 9, Claude (Anthropic) helped the learner recover unpushed work, diagnose the failing test, offer persuasion options the learner chose from, record the learner's observations in SPEC.md, open the PR in the correct repository, and publish to GitHub Pages.

## Product image

- The learner wanted a more realistic, premium look and supplied an AI-generated product image of a plain white tee. It is labeled on the page as AI-generated, and the page states that the pictured “100% cotton” label text is illustrative only. A stock photo showing another brand's label was rejected as misleading.

## References

- Modernist: Swiss Style / International Typographic Style (Poster House; Swiss National Library).
- Postmodernist: the Memphis Group (Vitra Design Museum).
- Claude found these sources; the learner chose the pairing. Links and annotations are in SPEC.md.
