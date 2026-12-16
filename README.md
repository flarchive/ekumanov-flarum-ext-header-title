# Header Title

A Flarum 2 extension that keeps the discussion title in view while you read.

Once the heading scrolls behind the desktop header, the title fades into the
space between the navigation links and the account controls. Scroll back to the
heading and the header copy fades out. Reduced motion preferences disable the fade.

Click the header title (or press Enter on it) to jump back to the first post,
just like the scrubber's "Original Post" link. Long titles end in an ellipsis.
Hover to read the full title. When navigation
leaves 150 pixels or less, the title disappears. Flarum's phone layout keeps
its post counter and navigation unchanged.

## Installation

Run this command in your Flarum 2 directory (PHP 8.3 or later).

```sh
composer require ekumanov/flarum-ext-header-title
```

Enable **Header Title** in the admin panel. No settings, migrations,
or additional API requests are needed. Designed for Flarum's standard header
and discussion hero.

## Development

From `js/`, run `npm ci` followed by `npm run build`. Commit the production
bundle in `js/dist/forum.js`. Flarum compiles the LESS stylesheet.

## Browser checks

- Open a long discussion at the first post and at a deep link. Check that the
  header title appears only after the original heading has left view.
- Scroll back up, navigate home, then open a different discussion. Check for
  stale titles. Rename a discussion and verify the hover text updates.
- Click the header title from deep in a long discussion: it should load the
  first page, scroll to the top and drop the post number from the URL. With the
  keyboard, Tab to it and press Enter: focus should land on the heading.
- Try a long title with navigation links, as a guest and a member. Narrow the
  window until the title disappears. Check the links and menus still work.
- Resize across 768px in both directions. On phones, open the drawer and use
  the post counter to jump to the beginning.
- Check dark mode, a colored header, and reduced motion.

## License

MIT
