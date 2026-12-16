# Petr Teplý

[View the site](https://majkey25.github.io/petrteply/) · [Edit the page](index.html)

A single-page professional profile covering key account management, price negotiations, industry experience and regional coverage. The navigation links jump to sections on the same page.

## Editing the page

Open `index.html` directly in a browser. The HTML, styles, inline icons and navigation script share the same file. Keep the section IDs stable when renaming headings so existing links still reach the right section.

The [portrait](assets/profile.jfif) appears both as a background and in the profile. Check both crops after replacing it.

## Mobile navigation

```mermaid
flowchart TD
    Width{"Viewport at most 920 px?"} -->|No| Show["Show header"]
    Width -->|Yes| Top{"Near the top or scrolling up?"}
    Top -->|Yes| Show
    Top -->|No| Down{"Scrolled down over 6 px?"}
    Down -->|Yes| Hide["Hide header"]
    Down -->|No| Keep["Keep current visibility"]
```

At a narrow width, follow the Contact link, scroll back up and widen the window past 920 px. The header should return and the section heading should remain readable. Check `syncMobileHeaderOffset` if a longer navigation label changes the header height.
