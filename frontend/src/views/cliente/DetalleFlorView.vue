<script setup>
const IMG_ROJO =
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85'
const IMG_ROSA =
  'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=85'
const IMG_BLANCO =
  'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85'
const IMG_GIRASOLES =
  'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=900&q=85'
const IMG_PEONIAS =
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85'

const producto = {
  id: 2,
  name: 'Bouquet Imperial de Rosas de Corte Fino',
  stemBadge: 'TALLO DE EXPORTACIÓN 70CM',
  description:
    'Arreglo icónico confeccionado con 24 tallos selectos de botón extragrande, follaje silvestre de eucalipto dólar y sellado con lazo suntuoso de satén verde esmeralda. Sus notas aromáticas evocan rocío matinal, tierra viva y una presencia señorial insuperable para momentos memorables.',
  specs: 'Altura: ~65 - 70 cm • Aroma: Intenso Dulce • Vida en Florero: 8–10 Días',
  price: '$1,250.00',
  image: IMG_ROJO,
}

const miniaturas = [
  { id: 'carmesi', label: 'Carmesí Real', image: IMG_ROJO, activa: true },
  { id: 'rosa', label: 'Rosa Empolvado', image: IMG_ROSA, activa: false },
  { id: 'blanco', label: 'Blanco Marfil', image: IMG_BLANCO, activa: false },
]

const categoriasRecomendadas = [
  { label: 'ANIVERSARIO', activa: true },
  { label: 'CUMPLEAÑOS', activa: false },
  { label: 'AGRADECIMIENTO', activa: false },
  { label: 'AMOR INCONDICIONAL', activa: false },
]

const obrasRelacionadas = [
  {
    id: 1,
    badge: 'LO MÁS VENDIDO',
    badgeTone: 'light',
    collection: 'COLECCIÓN NUPCIAL',
    name: 'Ramo Nupcial Bianca',
    description:
      'Callas holandesas blancas puras, rosas inglesas de jardín y finos acentos de eucalipto perla.',
    price: '$1,650.00',
    image_url: IMG_BLANCO,
  },
  {
    id: 3,
    badge: 'TEMPORADA',
    badgeTone: 'warm',
    collection: 'COMPOSICIONES EN JARRÓN',
    name: 'Girasoles Sol de Campo',
    description:
      'Girasoles de cultivo sustentable combinados con manzanilla silvestre montados en jarrón...',
    price: '$890.00',
    image_url: IMG_GIRASOLES,
  },
  {
    id: 4,
    badge: 'EDICIÓN LIMITADA',
    badgeTone: 'light',
    collection: 'SOMBRERERAS DE LUJO',
    name: 'Caja Velvet Peonías',
    description:
      'Caja cilíndrica marfil con peonías holandesas rosadas de temporada e hidratación oculta...',
    price: '$1,980.00',
    image_url: IMG_PEONIAS,
  },
]
</script>

<template>
  <div class="detail-page">
    <div class="detail-container">
      <!-- 1. SECCIÓN PRINCIPAL DEL PRODUCTO -->
      <section class="product-hero" aria-label="Detalle del arreglo floral">
        <!-- Galería izquierda -->
        <div class="gallery-column">
          <div class="main-image-frame">
            <img :src="producto.image" :alt="producto.name" />

            <span class="stem-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" d="M12 7v5l3 2" />
              </svg>
              <span>{{ producto.stemBadge }}</span>
            </span>

            <button type="button" class="fav-btn" aria-label="Agregar a favoritos">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                />
              </svg>
            </button>

            <button type="button" class="gallery-arrow arrow-prev" aria-label="Tonalidad anterior">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m10 3.5-4.5 4.5 4.5 4.5" />
              </svg>
            </button>

            <button type="button" class="gallery-arrow arrow-next" aria-label="Siguiente tonalidad">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m6 3.5 4.5 4.5-4.5 4.5" />
              </svg>
            </button>
          </div>

          <div class="thumbnails-grid" role="list" aria-label="Variantes de color">
            <button
              v-for="miniatura in miniaturas"
              :key="miniatura.id"
              type="button"
              class="thumb-card"
              :class="{ 'is-active': miniatura.activa }"
            >
              <img :src="miniatura.image" :alt="miniatura.label" loading="lazy" />
              <span class="thumb-label">{{ miniatura.label }}</span>
            </button>
          </div>
        </div>

        <!-- Información y compra derecha -->
        <div class="info-column">
          <h1 class="product-title">{{ producto.name }}</h1>

          <div class="description-section">
            <span class="section-eyebrow">DESCRIPCIÓN BOTÁNICA</span>

            <div class="description-card">
              <p class="description-text">{{ producto.description }}</p>
              <p class="description-specs">{{ producto.specs }}</p>
            </div>
          </div>

          <div class="purchase-card">
            <div class="price-group">
              <span class="purchase-label">PRECIO</span>
              <div class="price-row">
                <span class="price-value">{{ producto.price }}</span>
                <span class="price-currency">MXN</span>
              </div>
            </div>

            <div class="quantity-group">
              <span class="purchase-label">CANTIDAD</span>
              <div class="qty-stepper">
                <button type="button" class="qty-btn" aria-label="Disminuir cantidad">−</button>
                <span class="qty-value">1</span>
                <button type="button" class="qty-btn" aria-label="Aumentar cantidad">+</button>
              </div>
            </div>
          </div>

          <button type="button" class="add-to-cart-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M6 7h12l-1 12H7L6 7Z" />
              <path d="M9 7V5a3 3 0 1 1 6 0v2" />
            </svg>
            <span>AÑADIR AL CARRITO</span>
          </button>

          <div class="categories-section">
            <span class="section-eyebrow">CATEGORÍAS RECOMENDADAS</span>
            <div class="category-chips">
              <button
                v-for="categoria in categoriasRecomendadas"
                :key="categoria.label"
                type="button"
                class="category-pill"
                :class="{ 'is-active': categoria.activa }"
              >
                {{ categoria.label }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. SEPARADOR EDITORIAL -->
      <div class="atelier-divider" role="separator">
        <span class="divider-line"></span>
        <span class="divider-badge">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 3c1.6 2.1 2.2 4.1 1.7 5.7 1.6-.6 3.5-.1 5.3 1.3-2.1 1.6-4.1 2.2-5.7 1.7.6 1.6.1 3.5-1.3 5.3-1.6-2.1-2.2-4.1-1.7-5.7-1.6.6-3.5.1-5.3-1.3 2.1-1.6 4.1-2.2 5.7-1.7C10.1 6.7 10.6 4.8 12 3Z"
            />
          </svg>
          <span>RECOMENDACIONES DEL ATELIER</span>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 3c1.6 2.1 2.2 4.1 1.7 5.7 1.6-.6 3.5-.1 5.3 1.3-2.1 1.6-4.1 2.2-5.7 1.7.6 1.6.1 3.5-1.3 5.3-1.6-2.1-2.2-4.1-1.7-5.7-1.6.6-3.5.1-5.3-1.3 2.1-1.6 4.1-2.2 5.7-1.7C10.1 6.7 10.6 4.8 12 3Z"
            />
          </svg>
        </span>
        <span class="divider-line"></span>
      </div>

      <!-- 3. OBRAS FLORALES RELACIONADAS -->
      <section class="related-section" aria-labelledby="related-heading">
        <h2 id="related-heading" class="related-title">Obras Florales Relacionadas</h2>

        <div class="related-grid">
          <article v-for="item in obrasRelacionadas" :key="item.id" class="related-card">
            <div class="related-media">
              <RouterLink :to="`/flores/${item.id}`" class="related-img-link" :aria-label="item.name">
                <img :src="item.image_url" :alt="item.name" loading="lazy" />
              </RouterLink>

              <span class="related-badge" :class="`badge-${item.badgeTone}`">
                {{ item.badge }}
              </span>

              <button type="button" class="fav-btn" aria-label="Agregar a favoritos">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                  />
                </svg>
              </button>
            </div>

            <div class="related-body">
              <span class="related-collection">{{ item.collection }}</span>

              <h3 class="related-name">
                <RouterLink :to="`/flores/${item.id}`">{{ item.name }}</RouterLink>
              </h3>

              <p class="related-description">{{ item.description }}</p>

              <div class="related-footer">
                <div class="related-price-block">
                  <span class="related-price-label">PRECIO</span>
                  <span class="related-price-value">
                    {{ item.price }} <span class="related-price-mxn">MXN</span>
                  </span>
                </div>

                <button type="button" class="related-add-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M6 7h12l-1 12H7L6 7Z" />
                    <path d="M9 7V5a3 3 0 1 1 6 0v2" />
                  </svg>
                  <span>AÑADIR</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f3f0e8;
  --z-bg-pill: rgba(255, 255, 255, 0.94);

  --z-border: #eae4da;
  --z-border-strong: #dcd4c6;

  --z-text-primary: #1a241e;
  --z-text-secondary: #636964;
  --z-text-muted: #8a8f8a;

  --z-accent-forest: #0e2e1d;
  --z-accent-forest-hover: #17442c;
  --z-accent-warm: #c5864c;
  --z-accent-heart: #b83b48;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 18px rgba(14, 46, 29, 0.04);
  --z-shadow-card-hover: 0 12px 28px rgba(14, 46, 29, 0.09);
  --z-shadow-float: 0 2px 10px rgba(14, 46, 29, 0.14);

  --z-transition: 0.22s ease;
}

.detail-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 1.5rem 1rem 3.5rem;
}

.detail-container {
  max-width: 1180px;
  margin: 0 auto;
}

/* 1. Hero de producto */
.product-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

.gallery-column {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.main-image-frame {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--z-radius-lg);
  overflow: hidden;
  background-color: var(--z-bg-soft);
  box-shadow: var(--z-shadow-card);
}

.main-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.stem-badge {
  position: absolute;
  top: 0.95rem;
  left: 0.95rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.78rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
}

.stem-badge svg {
  width: 13px;
  height: 13px;
  color: var(--z-accent-forest);
}

.fav-btn {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background-color: var(--z-bg-pill);
  color: var(--z-text-secondary);
  display: grid;
  place-items: center;
  padding: 6px;
  cursor: pointer;
  box-shadow: var(--z-shadow-float);
  transition: transform var(--z-transition), color var(--z-transition),
    background-color var(--z-transition);
}

.fav-btn:hover {
  transform: scale(1.08);
  background-color: var(--z-bg-surface);
  color: var(--z-accent-heart);
}

.fav-btn svg {
  width: 100%;
  height: 100%;
}

.gallery-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: var(--z-radius-sm);
  border: 1px solid var(--z-border);
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: var(--z-shadow-float);
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.gallery-arrow:hover {
  background-color: var(--z-bg-surface);
  transform: translateY(-50%) scale(1.05);
}

.gallery-arrow svg {
  width: 15px;
  height: 15px;
}

.arrow-prev {
  left: 0.9rem;
}

.arrow-next {
  right: 0.9rem;
}

.thumbnails-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}

.thumb-card {
  position: relative;
  aspect-ratio: 1 / 1;
  padding: 0;
  border: 2px solid transparent;
  border-radius: var(--z-radius-md);
  overflow: hidden;
  background-color: var(--z-bg-soft);
  cursor: pointer;
  transition: border-color var(--z-transition), transform var(--z-transition);
}

.thumb-card:hover {
  transform: translateY(-2px);
}

.thumb-card.is-active {
  border-color: var(--z-accent-forest);
}

.thumb-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-label {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1.25rem 0.6rem 0.5rem;
  background: linear-gradient(to top, rgba(16, 26, 20, 0.72), transparent);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 500;
  text-align: left;
}

/* Columna derecha */
.info-column {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.product-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.9rem, 3.1vw, 2.5rem);
  font-weight: 500;
  line-height: 1.14;
  letter-spacing: -0.015em;
  color: var(--z-text-primary);
}

.section-eyebrow {
  display: block;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.55rem;
}

.description-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.description-text {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.65;
  color: var(--z-text-secondary);
}

.description-specs {
  margin: 0;
  padding-top: 0.85rem;
  border-top: 1px solid var(--z-border);
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.purchase-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1rem 1.25rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.price-group,
.quantity-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.quantity-group {
  align-items: flex-end;
}

.purchase-label {
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.price-value {
  font-family: var(--z-font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  line-height: 1;
  color: var(--z-text-primary);
}

.price-currency {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--z-text-muted);
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-page);
  overflow: hidden;
}

.qty-btn {
  width: 34px;
  height: 34px;
  border: none;
  background: transparent;
  color: var(--z-text-primary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background-color var(--z-transition);
}

.qty-btn:hover {
  background-color: var(--z-bg-soft);
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.add-to-cart-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.95rem 1.5rem;
  border: none;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: #ffffff;
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.add-to-cart-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.add-to-cart-btn svg {
  width: 16px;
  height: 16px;
}

.category-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.category-pill {
  padding: 0.45rem 0.95rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-surface);
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), color var(--z-transition),
    border-color var(--z-transition);
}

.category-pill:hover {
  border-color: var(--z-accent-forest);
  color: var(--z-text-primary);
}

.category-pill.is-active {
  background-color: var(--z-accent-forest);
  border-color: var(--z-accent-forest);
  color: #ffffff;
}

/* 2. Separador editorial */
.atelier-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 3.25rem 0 2.5rem;
}

.divider-line {
  flex: 1;
  height: 1px;
  background-color: var(--z-border);
}

.divider-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  white-space: nowrap;
}

.divider-badge svg {
  width: 12px;
  height: 12px;
  color: #8f6b4a;
}

/* 3. Productos relacionados */
.related-section {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.related-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.5rem, 2.3vw, 1.85rem);
  font-weight: 500;
  color: var(--z-text-primary);
}

.related-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.related-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  overflow: hidden;
  box-shadow: var(--z-shadow-card);
  transition: transform var(--z-transition), box-shadow var(--z-transition);
}

.related-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--z-shadow-card-hover);
}

.related-media {
  position: relative;
  aspect-ratio: 1 / 1.02;
  background-color: var(--z-bg-soft);
  overflow: hidden;
}

.related-img-link {
  display: block;
  width: 100%;
  height: 100%;
}

.related-img-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.related-card:hover .related-img-link img {
  transform: scale(1.03);
}

.related-badge {
  position: absolute;
  top: 0.8rem;
  left: 0.8rem;
  padding: 0.28rem 0.65rem;
  border-radius: 4px;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
  pointer-events: none;
}

.badge-light {
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
}

.badge-warm {
  background-color: var(--z-accent-warm);
  color: #ffffff;
}

.related-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.1rem 1.15rem 1.2rem;
}

.related-collection {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.35rem;
}

.related-name {
  margin: 0 0 0.45rem;
  font-family: var(--z-font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.25;
}

.related-name a {
  color: var(--z-text-primary);
  text-decoration: none;
}

.related-name a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.related-description {
  margin: 0 0 1.15rem;
  font-size: 0.77rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-footer {
  margin-top: auto;
  padding-top: 0.9rem;
  border-top: 1px solid var(--z-border);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

.related-price-block {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.related-price-label {
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.related-price-value {
  font-family: var(--z-font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.related-price-mxn {
  font-family: var(--z-font-sans);
  font-size: 0.64rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.related-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.78rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background: transparent;
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--z-transition), border-color var(--z-transition),
    color var(--z-transition);
}

.related-add-btn:hover {
  background-color: var(--z-bg-page);
  border-color: var(--z-border-strong);
}

.related-add-btn svg {
  width: 14px;
  height: 14px;
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .detail-page {
    padding: 2rem 1.5rem 4rem;
  }

  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .atelier-divider {
    margin: 4rem 0 2.75rem;
  }
}

@media (min-width: 1024px) {
  .detail-page {
    padding: 2.5rem 2rem 5rem;
  }

  .product-hero {
    grid-template-columns: 1.22fr 0.95fr;
    gap: 2.5rem;
  }

  .related-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6rem;
  }
}
</style>
