# Social Icon Hover Upgrade

Runnable recreation of the uploaded 11-second screen recording.

## Run
No build tools or dependencies are needed.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Screen content recreated
- Heading: SOCIAL ICON HOVER UPGRADE
- Subtitle: HTML | CSS
- Basic Social Icons row: Facebook, Instagram, X, LinkedIn.
- Premium Social Icons row: Facebook, Instagram, X, LinkedIn.
- Footer: Follow For More UI Inspiration 🚀
- Pale blue-grey background and raised white icon tiles.

## Readable source extracted from the video

The visible HTML snippet includes these social links and Font Awesome class names:
```html
<a class="instagram">
  <i class="fab fa-instagram"></i>
</a>
<a class="twitter">
  <i class="fab fa-x-twitter"></i>
</a>
<a class="linkedin">
  <i class="fab fa-linkedin-in"></i>
</a>
```

The visible CSS includes:
```css
background: #eef2f7;
box-shadow:
  -8px -8px 16px #fff,
   8px 8px 16px #cfd5df;
transition: .35s
  cubic-bezier(.2, .8, .2, 1);

.social a:hover {
  transform: translateY(-3px);
  box-shadow:
    inset -6px -6px 12px #fff,
    inset 6px 6px 12px #cfd5df;
}
```

The recording's tiny code panels do not expose every line clearly. The project is a complete visual/functional reconstruction using the visible design and readable snippets, not a byte-for-byte copy of the original source. Inline SVG icons are used instead of requiring Font Awesome to load. Social links open the respective public platforms in a new tab.
