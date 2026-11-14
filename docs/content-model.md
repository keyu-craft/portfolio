# Portfolio project content model

Project content lives in `src/content/projects/*.yaml` and is validated by `src/content.config.ts`.

## Design principles

1. **One source for cards and case studies.** Homepage cards use the same entry that will later power `/work/[id]` pages.
2. **Personal contribution is explicit.** `role` and `contribution` are separate from team-level `approach` and `outcome`.
3. **Claims are evidence-backed.** Numeric or evaluative claims belong in `evidence`; case sections reference evidence by ID.
4. **Media is reusable and accessible.** Every asset has a stable ID, type, role and alt text. Sections reference media by ID.
5. **Limitations stay visible.** `limitations` prevents a strong visual story from overstating what the research proved.
6. **Publication state is data.** Anonymisation, team permission and publishing notes are stored with each project.

## Field groups

| Group | Fields | Used for |
| --- | --- | --- |
| Ordering | `order`, `featured`, `status`, `accent` | Homepage selection and visual order |
| Card copy | `title`, `subtitle`, `eyebrow`, `summary`, `capabilities` | Selected-work cards |
| Context | `period`, `context`, `team`, `role` | Case-study overview |
| Ownership | `contribution` | “My role” section and interview preparation |
| Story | `challenge`, `approach`, `outcome`, `narrative` | Hero and narrative spine |
| Research | `methods`, `tools`, `evidence` | Method and results sections |
| Composition | `sections`, `media` | Future case-study page rendering |
| Boundaries | `limitations`, `nextSteps`, `publication` | Honest claims and editorial checks |
| Discovery | `links`, `seo` | Demo links and page metadata |

## Reference rules

- Every ID listed in `sections[].evidence` must match an item in `evidence[].id`.
- Every ID listed in `sections[].media` must match an item in `media[].id`.
- Public media belongs under `public/images/projects/<project-id>/`.
- Do not put participant data, client-confidential source paths or passwords in content entries.
- `status: draft` means the content can appear on the homepage when `featured: true`, but its detail page should not be presented as final.

## Adding a project

1. Duplicate the closest YAML entry in `src/content/projects/`.
2. Give the filename a stable, URL-safe project ID.
3. Complete the card, context, ownership and publication fields first.
4. Add evidence and media with stable IDs before referencing them from sections.
5. Run `npm run build`; schema violations will fail the build with the affected field.

## Rendering architecture

```text
BaseLayout
├── SiteHeader
├── Homepage
│   └── ProjectCard × featured projects
├── ProjectLayout
│   ├── ProjectHero
│   ├── EvidenceGrid
│   ├── ProjectSection × configured sections
│   │   └── MediaFigure × referenced media
│   └── ProjectNavigation
└── SiteFooter
```

- `BaseLayout` owns document metadata, canonical and social tags, global navigation, footer and reduced-motion-aware reveal behaviour.
- `ProjectLayout` owns the common case-study sequence: hero, overview, framing, evidence, contribution and evidence boundaries.
- `src/pages/work/[id].astro` generates one static route per project and only coordinates data and previous/next navigation.
- Project-specific differences live in content entries, not duplicated page templates.
