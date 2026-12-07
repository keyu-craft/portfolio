# keyuliu.me UI guidelines

One rule set for every page: home, About, case studies and ongoing projects.
The values live in `src/styles/tokens.css`; shared header, footer, text links and icon buttons live in `src/styles/chrome.css`. Pages use the tokens; they do not invent their own sizes or colours.

## 1. Typefaces

| Face | Use it for | Never for |
|---|---|---|
| **Patrick Hand** (`--font-display`) | Page title (h1), section titles (h2), project titles on cards and case pages, the diver's "Hi, I'm Keyu" breath bubble (17px; 15px on phones) | Navigation, labels, buttons, body text, captions, names in cards |
| **Nunito** (`--font-body`) | Everything else | — |

Chinese pages swap both for Noto Sans SC (currently hidden).

## 2. Type scale

| Token | Size | Face / weight | Role |
|---|---|---|---|
| `--text-display` | 44–64px | Display 400 | Page title: hero statement, "Keyu Liu", case-study title |
| `--text-h2` | 36–52px | Display 400 | Section title: "Ongoing explorations", "Contact", case sections, featured project |
| `--text-h3` | 28–36px | Display 400 | Second-tier project titles (Workflow Intelligence, EasyGO) |
| `--text-h4` | 26px | Display 400 | Project card titles, next/previous project |
| `--text-title` | 19px | Nunito 700 | Module and card headings: "CV and contact", "Work", h3 inside case sections, person name |
| `--text-lead` | 19px | Nunito 400/600 | Intro line under a title |
| `--text-body` | 17px | Nunito 400 | Body text, list values, card labels (700) |
| `--text-small` | 15px | Nunito 400–700 | Navigation, buttons, labels, meta, captions, card details |
| `--text-caption` | 13px | Nunito 400–600 | Tags, status pills, counters |

Labels are sentence case. No uppercase, no letter-spacing.

## 3. Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | #073149 | Primary text on light surfaces |
| `--ink-2` | #2f5566 | Secondary text on light surfaces (≥5:1 on paper and on the hero cyan) |
| `--foam` | #f8fbf4 | Primary text on deep-sea surfaces |
| `--foam-2` | #d7eef0 | Secondary text on deep-sea surfaces |
| `--accent` | #126d96 | Link and action words on light surfaces |
| `--signal` | #ffe17a | Accent and focus ring on dark surfaces |
| `--line` / `--line-light` | — | Dividers and card borders on light / dark |

Two text colours per surface, never more. A second paragraph at the same size uses the same colour.

## 4. Header (one component: `SiteHeader.astro`)

- Same on every page: "Keyu Liu" left (Nunito 800, 17px), Work / About / Contact centred (Nunito 600, 15px), actions right.
- Height 72px; side padding = page gutter; content capped at 1440px.
- Home uses the transparent `overlay` variant; other pages use the solid variant with a bottom border.
- Actions sit flush right. The motion toggle is an `icon-button`: 34px circle in a 44px hit area.
- Mobile: navigation becomes the bottom pill.

## 5. Icons and arrows

One stroke icon family (1.8–2px stroke, rounded caps). Each arrow means one thing:

| Arrow | Meaning | Where |
|---|---|---|
| → in a 40px round button | Go to a page on this site | Project cards, "More about me" |
| ↓ with a baseline (tray) | A file to keep: opens the PDF in a new tab, where the visitor views or saves it | CV, Portfolio |
| ↗ | Open a link (email, LinkedIn) | Contact cards |
| Two overlapping squares, 34px circle in a 44px hit area | Copy the email address; turns into a check with a "Copied" tip for 1.8s (`CopyButton.astro`) | Email card, right of "Open" |
| ← text link | Back to a list | "← Selected work", "← Back to the work" |
| ↑ text link | Back to top | Footer, long pages only (more than two screens) |

The action word ("Download", "Open") appears beside the icon only when there is room.

## 6. Components

- **Buttons**: pill, 44px tall, Nunito 700 15px, label then icon. Primary = filled ink (on light) or cream (on dark). Secondary = outline.
- **Link cards**: one row: icon, label (+ detail), action on the right. Files (CV, Portfolio) are grouped apart from contact (Email, LinkedIn). CV is the emphasised card.
- **Logo tiles**: 44px, radius 12px, real organisation logo.
- **Radius**: 10px small, 16px cards, pill for buttons and chips.
- **Case study images**: clicking one opens it in the in-page viewer (`ImageViewer.astro`) over the deep-sea colour, with its caption; Esc, the close button or a click closes it. Images never open a new tab, and captions carry no "Click to zoom" hint.
- **Touch targets**: 44px minimum.

## 7. Words

- The CV is called **CV** everywhere. Never "Resume", "Résumé", "PDF" or "opens in a new tab" in visible labels.
- No explanatory or hint copy Keyu did not supply.
- Numbers are written in the reader's terms.
