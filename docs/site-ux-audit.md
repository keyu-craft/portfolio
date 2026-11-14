# Portfolio UX audit and optimisation direction

Updated: 2026-11-10
Scope: homepage, project discovery and shared case-study structure
Audience: recruiters and hiring managers reviewing a mixed UX, product, research and data portfolio

## Executive assessment

The current homepage has a strong opening proposition and a memorable underwater image. It already avoids forcing the work into one job-title category and gives all four projects direct access. The main weakness is continuity: the immersive surface metaphor ends after the hero, while the rest of the page returns to a conventional editorial grid. The case-study template also repeats overview information before the reader reaches the actual decisions.

### Current strengths

- The opening line is concise and distinctive.
- The education-to-delivery-to-HCI path explains the point of view without a long biography.
- The four projects use the same three factual fields: problem, role and key decision.
- Ownership, evidence boundaries and next steps are explicit on case pages.
- Skip navigation, semantic headings and reduced-motion CSS already exist.

### Priority issues

1. **Story discontinuity:** the site moves from an immersive ocean hero to a generic portfolio grid without an invitation or descent beat.
2. **Slow project comparison:** each homepage card is large, so visitors cannot see the range of all four projects in one scan.
3. **Weak visual evidence:** project imagery is absent from the homepage even when assets exist. EasyGO should visibly use its persona, journey map and storyboard rather than being treated as asset-light.
4. **Repeated case-study framing:** overview, challenge/approach/outcome and evidence blocks repeat before the decision-led story begins.
5. **Fragmented visual system:** Arial/Georgia and four unrelated accent colours conflict with the selected Tidal Editorial system.
6. **Small supporting type:** several labels use 0.55–0.68rem, which is unnecessarily difficult to read even when contrast passes.

### Heuristic scorecard

| Criterion | Status | Evidence from the current site |
| --- | --- | --- |
| Immediate orientation | Strong | The attitude statement and three-point background answer who Keyu is quickly. |
| Desire to continue | Partial | The hero creates curiosity, but there is no narrative bridge between the surface image and the work grid. |
| Four-project comparison | Partial | Fields are consistent, but the vertically large cards make the full range slow to scan. |
| Evidence and authorship | Strong | Role, contribution, evidence boundaries and next steps are represented in the content model. |
| Visual coherence | Priority | Generic Arial/Georgia typography and four accent colours conflict with the selected ocean system. |
| Accessibility | Partial | Semantic structure, skip navigation and reduced motion exist; small labels and 320px/200% reflow still need correction and manual testing. |
| Case-study efficiency | Priority | Overview, challenge/approach/outcome and evidence repeat before the decision-led chapters. |

## Current visitor path

```mermaid
---
title: Current portfolio visitor path
---
flowchart TD
  accTitle: Current portfolio visitor path
  accDescr: The hero establishes a strong ocean metaphor, but the following sections become generic and project comparison requires long scrolling.

  A["Surface hero<br/>Strong attitude statement"] --> B["Background path<br/>Education · delivery · HCI"]
  B --> C["Selected work introduction<br/>Explanatory paragraph"]
  C --> D1["Large EasyGO card"]
  D1 --> D2["Large Mind Garden card"]
  D2 --> D3["Large Workflow Intelligence card"]
  D3 --> D4["Large Evidence over Instinct card"]
  D4 --> E["Generic About section"]
  E --> F["Contact"]

  B -. "Metaphor stops" .-> C
  D1 -. "Four-project comparison requires scrolling" .-> D4
```

## Proposed homepage story

```mermaid
---
title: Proposed surface-to-resurface homepage
---
flowchart TD
  accTitle: Proposed homepage story
  accDescr: A recruiter gets immediate project access, follows a personal descent explaining Keyu's point of view, compares four projects and reaches contact without an extra closing report.

  A["Surface<br/>Attitude + compact credibility path"] --> B["Personal descent<br/>Structure · consequence · human signal"]
  B --> C["Dive sites<br/>Four compact project cards in one scan"]
  C --> D1["EasyGO<br/>Service design"]
  C --> D2["Mind Garden<br/>HCI research and evaluation"]
  C --> D3["Workflow Intelligence<br/>Enterprise data product"]
  C --> D4["Evidence over Instinct<br/>Experiment design and analysis"]
  D1 --> E["Resurface<br/>Contact me + LinkedIn"]
  D2 --> E
  D3 --> E
  D4 --> E
  A -. "Persistent direct Work link" .-> C
```

## Proposed shared case-study structure

```mermaid
---
title: Summary-detail-summary case-study structure
---
flowchart LR
  accTitle: Proposed shared case-study structure
  accDescr: Each case study begins with a 30-second brief, presents three decision-led chapters and ends with outcomes, ownership, limits and the next test.

  A["Dive brief<br/>Problem · role · decision · outcome"] --> B["What was hidden?<br/>Tension and evidence"]
  B --> C["How I investigated<br/>Only decisive methods"]
  C --> D["What changed?<br/>Design, system or interpretation"]
  D --> E["Surface notes<br/>Contribution · limits · next test"]

  B -. "Progressive disclosure" .-> X["Raw methods, extra screens and tables"]
  C -. "Progressive disclosure" .-> X
```

## Recommendation by layer

| Layer | Keep | Change in the optimised direction |
| --- | --- | --- |
| Surface | Headline, diving image, three-point background | Reduce hero height slightly and make Work visible without a scroll ritual |
| Descent | Ocean metaphor | Use a scroll-linked depth transition to connect information systems, delivery and HCI to Keyu's point of view |
| Projects | Equal structure and direct case links | Use a 2×2 desktop comparison grid with one dominant visual and Hidden / My part / Changed |
| EasyGO | User-needs and evaluation leadership | Show persona, journey map and storyboard as the research-to-design evidence trail |
| Mind Garden | Garden metaphor and two-stage evaluation | Lead with the functional screen, then show research-to-design and validation |
| Workflow Intelligence | Anonymised dashboards and delivery evidence | Lead with the trace from fragmented systems to drill-down diagnosis |
| Evidence over Instinct | Experiment and statistical interpretation | Lead with the evidence ladder and the decision not to overclaim |
| Case pages | Evidence boundaries and ownership | Replace repeated framing with brief → three chapters → debrief |
| Visual system | Watercolour ocean image | Adopt Tidal Editorial fonts and semantic ocean tokens; remove project rainbow colours |
| Motion | Reduced-motion rule | Use normal scrolling, a moving dive-route marker and section-based depth navigation; never gate content |

## Accessibility acceptance criteria

- Body text is at least 16px; case-study narrative defaults to 18px.
- Supporting labels are at least 13px and do not carry essential meaning alone.
- Body text contrast is at least 4.5:1; meaningful controls and focus indicators reach 3:1.
- Project identity is communicated through title, number, image and text, not colour alone.
- The page reflows at 320 CSS pixels and remains usable at 200% zoom.
- All project links are ordinary semantic links and work without JavaScript.
- Decorative water response is absent for reduced motion and coarse pointers.
- Normal document scrolling is preserved; there is no scroll-jacking.

## Demo boundary

The route `/design-review-demo/` is an isolated concept page. It uses the real project facts and currently available public visuals, but it does not replace the production homepage. It ends at Contact me and LinkedIn, with no design-review or proofreading content after the public journey. The EasyGO visual remains an honest content-plan diagram until the original persona, journey-map and storyboard images are selected and exported for the website.
