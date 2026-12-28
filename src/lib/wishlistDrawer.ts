import { getCart, removeItem } from './merklisteStore';
import { getThumbUrl } from './imageUtils';
import { formatEuro, isAddon, MIN_ORDER_VALUE, missingToMinimum } from './pricing';
import type { CatalogProduct } from './types';
import { DJ_PAKET_UPGRADE_PRODUCTS, isDjPaketUpgradeSlug } from './djPaketeUpgrade';
import {
  KARAOKE_UPGRADE_PRODUCTS,
  KARAOKE_UPGRADE_GROUP,
  VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS,
  VERANSTALTUNGSPAKET_UPGRADE_GROUP,
} from './packageUpgradeData';

function resolveUpgradeProduct(slug: string): { title: string; price: string; priceValue: number; image: string } | null {
  if (isDjPaketUpgradeSlug(slug)) return DJ_PAKET_UPGRADE_PRODUCTS[slug];
  if ((KARAOKE_UPGRADE_GROUP as readonly string[]).includes(slug)) {
    return KARAOKE_UPGRADE_PRODUCTS[slug as keyof typeof KARAOKE_UPGRADE_PRODUCTS];
  }
  if ((VERANSTALTUNGSPAKET_UPGRADE_GROUP as readonly string[]).includes(slug)) {
    return VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS[slug as keyof typeof VERANSTALTUNGSPAKET_UPGRADE_PRODUCTS];
  }
  return null;
}

function getCatalog(): Record<string, CatalogProduct> {
  const script = document.getElementById('rental-catalog-data');
  if (!script) return {};
  try {
    const products: CatalogProduct[] = JSON.parse(script.textContent || '[]');
    const map: Record<string, CatalogProduct> = {};
    for (let i = 0; i < products.length; i++) {
      map[products[i].slug] = products[i];
    }
    return map;
  } catch {
    return {};
  }
}

function escapeHtml(s: string): string {
  if (!s) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateBadge(count: number): void {
  const badges = document.querySelectorAll<HTMLSpanElement>('.merkliste-badge');
  badges.forEach((badge) => {
    badge.textContent = String(count);
    if (count > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });
}

function renderSummary(items: { slug: string }[], catalog: Record<string, CatalogProduct>): void {
  const summary = document.getElementById('merkliste-summary');
  if (!summary) return;

  if (items.length === 0) {
    summary.replaceChildren();
    return;
  }

  const total = items.reduce((sum, item) => {
    const upgradeProduct = resolveUpgradeProduct(item.slug);
    const product = catalog[item.slug];
    return sum + (upgradeProduct?.priceValue ?? product?.priceValue ?? 0);
  }, 0);
  const missing = missingToMinimum(total);

  const box = document.createElement('div');
  box.className = 'rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-sm';

  const totalRow = document.createElement('p');
  totalRow.className = 'flex items-center justify-between gap-2';
  const totalLabel = document.createElement('span');
  totalLabel.textContent = 'Summe:';
  const totalValue = document.createElement('strong');
  totalValue.textContent = `ab ${formatEuro(total)} / Tag`;
  totalRow.append(totalLabel, totalValue);

  const hint = document.createElement('p');
  hint.className = missing > 0
    ? 'text-[var(--color-accent)] mt-1'
    : 'text-[var(--color-text-muted)] mt-1';
  hint.textContent = missing > 0
    ? `Es fehlen noch ${formatEuro(missing)} bis zum Mindestbestellwert von ${formatEuro(MIN_ORDER_VALUE)}.`
    : `Mindestbestellwert von ${formatEuro(MIN_ORDER_VALUE)} erreicht.`;

  box.append(totalRow, hint);
  summary.replaceChildren(box);
}

function renderMerkliste(): void {
  const container = document.getElementById('merkliste-contents');
  const footer = document.getElementById('merkliste-footer');
  if (!container) return;

  try {
    const data = getCart();
    const items = data.items || [];

    if (items.length === 0) {
      container.innerHTML = '<p class="text-[var(--color-text-muted)] text-center">Ihre Merkliste ist leer.</p>';
      if (footer) footer.classList.add('hidden');
      renderSummary([], {});
      updateBadge(0);
      return;
    }

    const catalog = getCatalog();
    renderSummary(items, catalog);
    let html = '<div class="space-y-4">';

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const upgradeProduct = resolveUpgradeProduct(item.slug);
      const product = catalog[item.slug];
      const title = escapeHtml(upgradeProduct ? upgradeProduct.title : product ? product.title : item.slug);
      const image = upgradeProduct ? upgradeProduct.image : product ? product.image : '';
      const priceStr = upgradeProduct ? upgradeProduct.price : product ? product.price : '';

      let imgHtml = '';
      if (image) {
        const thumbWebp = getThumbUrl(image);
        imgHtml = '<picture class="shrink-0">' +
          '<source srcset="' + escapeHtml(thumbWebp) + '" type="image/webp" />' +
          '<img src="' + escapeHtml(image) + '" alt="' + title + '" width="60" height="60" class="rounded-xl object-cover" />' +
          '</picture>';
      }

      html += '<div class="merkliste-item flex items-start space-x-4">' +
        imgHtml +
        '<div class="flex-1 space-y-2">' +
        '<h3 class="font-play font-lg font-bold">' + title + '</h3>' +
        '<p class="text-[var(--color-text-muted)] text-sm">Preis: <span class="font-semibold">' + escapeHtml(priceStr) + '</span></p>' +
        (product && isAddon(product)
          ? '<p class="text-[var(--color-accent)] text-xs">Zusatzgerät – Mindestbestellwert ' + formatEuro(MIN_ORDER_VALUE) + '</p>'
          : '') +
        '<div>' +
        '<button data-action="remove" data-slug="' + escapeHtml(item.slug) + '" class="text-[var(--color-accent)] hover:underline">Entfernen</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    if (footer) {
      footer.classList.remove('hidden');
    }

    updateBadge(items.length);

    const cartInput = document.getElementById('merkliste-data') as HTMLTextAreaElement | null;
    if (cartInput) {
      const vals = items.map((it) => {
        const upgradeProduct = resolveUpgradeProduct(it.slug);
        const prod = catalog[it.slug];
        const t = upgradeProduct ? upgradeProduct.title : prod ? prod.title : it.slug;
        const p = upgradeProduct ? upgradeProduct.price : prod ? prod.price : '';
        return t + ' (' + p + ')';
      });
      cartInput.value = vals.join(', ');
    }
  } catch {
    container.innerHTML = '<p class="text-[var(--color-text-muted)] text-center">Fehler beim Laden der Merkliste.</p>';
  }
}

function closeDrawer(): void {
  document.getElementById('merkliste-drawer')?.classList.remove('open');
}

function openDrawer(): void {
  const drawer = document.getElementById('merkliste-drawer');
  if (!drawer) return;
  drawer.classList.add('open');
  renderMerkliste();
  const closeBtn = document.getElementById('merkliste-close') as HTMLButtonElement | null;
  if (closeBtn) setTimeout(() => { closeBtn!.focus(); }, 50);
}

function toggleDrawer(): void {
  const drawer = document.getElementById('merkliste-drawer');
  if (!drawer) return;
  if (drawer.classList.contains('open')) {
    closeDrawer();
  } else {
    openDrawer();
  }
}

function prefillAndNavigate(): void {
  const cartInput = document.getElementById('merkliste-data') as HTMLTextAreaElement | null;
  if (cartInput) {
    const data = getCart();
    const items = data.items || [];
    if (items.length > 0) {
      const catalog = getCatalog();
      const vals = items.map((item) => {
        const upgradeProduct = resolveUpgradeProduct(item.slug);
        const prod = catalog[item.slug];
        const title = upgradeProduct ? upgradeProduct.title : prod ? prod.title : item.slug;
        const price = upgradeProduct ? upgradeProduct.price : prod ? prod.price : '';
        return title + ' (' + price + ')';
      }).join(', ');
      cartInput.value = vals;
    }
  }
  document.dispatchEvent(new CustomEvent('merkliste-prefill'));
  closeDrawer();
  window.location.href = '/vermietung#kontakt';
}

export function initWishlistDrawer(): void {
  document.addEventListener('toggle-merkliste', () => {
    toggleDrawer();
    const toggleBtn = document.querySelector<HTMLButtonElement>('[data-action="toggle-wishlist"]');
    if (toggleBtn) {
      const isOpen = document.getElementById('merkliste-drawer')?.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  document.getElementById('merkliste-close')?.addEventListener('click', closeDrawer);

  document.getElementById('merkliste-drawer')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDrawer();
  });

  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('[data-action]') as HTMLElement | null;
    if (!target) return;
    const action = target.dataset.action;
    const slug = target.dataset.slug;
    if (!action || !slug) return;

    if (action === 'remove') {
      removeItem(slug);
      renderMerkliste();
    }
  });

  document.getElementById('request-btn')?.addEventListener('click', prefillAndNavigate);
}