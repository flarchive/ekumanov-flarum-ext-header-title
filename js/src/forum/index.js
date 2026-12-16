import app from 'flarum/forum/app';
import { extend, override } from 'flarum/common/extend';
import DiscussionHero from 'flarum/forum/components/DiscussionHero';
import HeaderPrimary from 'flarum/forum/components/HeaderPrimary';

app.initializers.add('ekumanov-header-title', () => {
  let activeHero;
  let visible = false;

  // Same jump as the scrubber's "Original Post" link: the stream loads the
  // first page if needed, scrolls to the very top and updates the URL.
  const goToFirst = () => {
    const heading = activeHero?.element?.querySelector('.DiscussionHero-title');
    const stream = app.current.get('stream');
    const jump =
      stream && app.current.get('discussion') === activeHero?.attrs.discussion
        ? stream.goToFirst()
        : Promise.resolve(window.scrollTo({ top: 0 }));

    // The button hides itself once the heading is back in view, so hand focus
    // to the heading rather than letting it fall back to the document.
    jump.then(() => {
      if (!heading?.isConnected) return;
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    });
  };

  // Keep the title outside OverflowingList so it never competes with navigation.
  override(HeaderPrimary.prototype, 'view', function (original, ...args) {
    const controls = original(...args);
    const title = activeHero?.attrs.discussion.title();
    if (!title) return [controls];

    // While hidden the button is visibility: hidden (see the LESS), which also
    // takes it out of the tab order and the accessibility tree.
    return [
      controls,
      <div className={'HeaderDiscussionTitle' + (visible ? ' is-visible' : '')}>
        <button
          type="button"
          className="HeaderDiscussionTitle-button"
          dir="auto"
          title={title}
          aria-label={app.translator.trans('ekumanov-header-title.forum.back_to_top', { title }, true)}
          onclick={goToFirst}
        >
          <span>{title}</span>
        </button>
      </div>,
    ];
  });

  extend(DiscussionHero.prototype, 'oncreate', function () {
    const heading = this.element.querySelector('.DiscussionHero-title');
    const header = document.getElementById('header');
    if (!heading || !header) return;

    activeHero = this;
    visible = false;
    m.redraw();

    // Rebuild the intersection boundary when the header changes height, including
    // transitions between the mobile drawer and the desktop header.
    let intersection;
    const size = new ResizeObserver(() => {
      intersection?.disconnect();
      const height = header.offsetHeight;
      intersection = new IntersectionObserver((entries, observer) => {
        if (observer !== intersection || activeHero !== this) return;
        // Rapid scrolling can queue multiple crossings before delivery.
        const entry = entries[entries.length - 1];
        const above = !entry.isIntersecting && entry.boundingClientRect.bottom <= height;
        if (above !== visible) {
          visible = above;
          m.redraw();
        }
      }, { rootMargin: `-${height}px 0px 0px` });
      intersection.observe(heading);
    });
    size.observe(header);
    this.removeHeaderTitle = () => {
      size.disconnect();
      intersection?.disconnect();
      if (activeHero === this) {
        activeHero = null;
        m.redraw();
      }
    };
  });

  extend(DiscussionHero.prototype, 'onremove', function () {
    this.removeHeaderTitle?.();
  });
});
