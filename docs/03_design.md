# Design

## Sitemap and wireframes

The website will use a single-page portfolio structure.

Main sections:
1. Introduction
2. Education
3. Subjects
4. Projects and skills
5. Activities
6. Future plans
7. Contact
8. Privacy

The desktop layout will use a horizontal navigation bar and card-based content sections.

The mobile layout will use a compact navigation menu and vertically stacked cards.

The visual design will be inspired by the neon sunset atmosphere of GTA VI and Vice City.

## UML diagrams

The project will include:
- A use-case diagram showing the visitor's interactions with the portfolio.
- A component diagram showing the main website components.
- A sitemap showing the page structure.

Diagrams will be stored in `docs/diagrams/`.

## Architecture and page structure

The website will be a frontend portfolio application.

Planned structure:
- Header and navigation
- Hero section
- About and education sections
- Subjects and skills sections
- Projects and activities sections
- Future plans section
- Contact and privacy sections
- Footer

Content and translations should be separated from reusable UI components where practical.

## Navigation

The website will use single-page navigation.

Navigation links will scroll to the corresponding sections.

The navigation bar will remain accessible while scrolling.

On mobile devices, navigation will use a compact menu.

## Language switching

The website will support Kazakh, Russian, and English.

A language switcher will be available in the header.

Changing the language will update all visible website content and the HTML `lang` attribute.

The selected language will be handled on the frontend without requiring a backend.

## Storage

The website will not require a database or server-side storage.

Portfolio content and translations will be stored in project files.

No visitor accounts or personal visitor data will be collected.

## Design decisions and trade-offs

| Decision | Reason | Trade-off |
|---|---|---|
| Single-page layout | Simple navigation and implementation | Long scrolling page |
| GTA VI / Vice City inspired theme | Distinctive visual identity | Must preserve readability |
| Three languages | Required multilingual support | More translation work |
| Static frontend | No backend or database needed | Content updates require code changes |
| Reusable components | Easier maintenance | Requires initial component planning |
| Responsive layout | Supports mobile and desktop | Additional testing required |

The visual style will use dark purple backgrounds, neon pink and cyan accents, sunset gradients, and atmospheric city imagery.

The design will be original and will not copy GTA VI logos, characters, or official artwork.

## Reused components

Planned reusable components:
- Header
- Navigation menu
- Language switcher
- Section heading
- Content card
- Project card
- Skill item
- Contact link
- Footer