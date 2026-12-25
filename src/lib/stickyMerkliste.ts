import { getCart } from './merklisteStore';

export function initStickyMerkliste(): void {
  function updateBadge(): void {
    const badges = document.querySelectorAll<HTMLSpanElement>('.sticky-merkliste .merkliste-badge');
    const cart = getCart();
    const items = cart.items || [];
    const count = items.length;
    badges.forEach((badge) => {
      badge.textContent = String(count);
      if (count > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });
  }

  const cta = document.querySelector<HTMLElement>('.sticky-merkliste');
  if (!cta) return;
  const c = cta;

  const threshold = parseInt(c.dataset.threshold || '15', 10);
  const requestBtn = c.querySelector<HTMLElement>('[data-action="request-now"]');
  const contactForm = document.querySelector<HTMLElement>('#kontakt .contact-form');
  let ticking = false;

  function syncRequestButton(): void {
    if (!requestBtn || !contactForm) return;
    const rect = contactForm.getBoundingClientRect();
    const formVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
    requestBtn.classList.toggle('is-hidden', formVisible);
  }

  function onScroll(): void {
    const scrollY = window.scrollY;
    const viewportH = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    const scrollPercent = (scrollY / (docH - viewportH)) * 100;
    c.classList.toggle('visible', scrollPercent > threshold);
    syncRequestButton();
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  document.addEventListener('toggle-merkliste', updateBadge);
  document.addEventListener('merkliste-prefill', updateBadge);
  updateBadge();

  syncRequestButton();
  window.addEventListener('load', syncRequestButton);
  window.addEventListener('pageshow', syncRequestButton);
  window.addEventListener('hashchange', syncRequestButton);

  function syncAddButton(): void {
    const addBtn = document.querySelector<HTMLButtonElement>('[data-action="add-to-wishlist"][data-product-slug]');
    if (!addBtn) return;
    const slug = addBtn.dataset.productSlug;
    if (!slug) return;
    const cart = getCart();
    const items = cart.items || [];
    const inCart = items.some((item) => item.slug === slug);
    addBtn.setAttribute('aria-pressed', inCart ? 'true' : 'false');
    addBtn.innerHTML = inCart
      ? '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg><span>Gemerkt</span>'
      : '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg><span>Merken</span>';
  }

  syncAddButton();
  document.addEventListener('toggle-merkliste', syncAddButton);
  document.addEventListener('merkliste-prefill', syncAddButton);

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    let btn = target.closest('[data-action="add-to-wishlist"]');
    if (btn) {
      const slug = (btn as HTMLElement).dataset.productSlug;
      if (slug) {
        document.dispatchEvent(new CustomEvent('add-to-wishlist', { detail: { slug } }));
      }
      return;
    }

    btn = target.closest('[data-action="toggle-wishlist"]');
    if (btn) {
      document.dispatchEvent(new CustomEvent('toggle-merkliste'));
      return;
    }

    btn = target.closest('[data-action="request-now"]');
    if (btn) {
      const panel = btn.closest('.sticky-panel');
      let slug: string | undefined;
      if (panel) {
        const addBtn = panel.querySelector<HTMLButtonElement>('[data-action="add-to-wishlist"]');
        if (addBtn) {
          slug = addBtn.dataset.productSlug;
        }
      }
      if (slug) {
        document.dispatchEvent(new CustomEvent('add-to-wishlist', { detail: { slug } }));
      } else {
        document.dispatchEvent(new CustomEvent('merkliste-prefill'));
      }
    }
  });
}