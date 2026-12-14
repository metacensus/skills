# Interaction behaviour

How the page behaves when it loads, gets input, waits or fails. These are the mechanics that keep an interface trustworthy under real use.

1. A button you can click twice can submit your form twice, so disable it while it's sending.
2. Small icons can be hard to tap on a phone, so enlarge the hit area.
3. If dark mode flashes on refresh, set the theme before the page paints.
4. Images can shift the layout as they load, so give them an aspect ratio to reserve space.
5. Pressing Enter should submit your form; if it doesn't, wrap the inputs in a `<form>`.
6. Anchor links can hide a heading under a sticky header; add `scroll-margin-top`.
7. Don't show errors while people are still typing; validate once they leave the field.
8. When a request fails, a spinner can spin forever; add an error state with a retry button.
9. Toasts can disappear while you're still reading them, so pause the timer on hover.
10. Before you share a link, add an Open Graph image so it shows a preview.
