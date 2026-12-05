<script setup>
const resumenArticulo = {
  badge: 'EDICIÓN ATELIER',
  name: 'Rosas Red Naomi',
  detail: '24 tallos botón extra grande',
  quantity: 1,
  price: '$1,250.00',
  image:
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=85',
}

const franjasHorarias = [
  'Tarde: 14:00 — 19:00 hrs',
  'Mañana: 09:00 — 13:00 hrs',
  'Express: 11:00 — 14:00 hrs',
]
</script>

<template>
  <div class="delivery-page">
    <div class="delivery-container">
      <div class="delivery-layout">
        <!-- COLUMNA IZQUIERDA -->
        <div class="delivery-main">
          <header class="delivery-header">
            <h1 class="delivery-title">Detalles de Entrega</h1>
            <p class="delivery-subtitle">
              Cuidamos cada flor desde nuestro taller en Torreón hasta las manos.
            </p>
          </header>

          <!-- Tarjeta Recoger en Atelier -->
          <section class="delivery-card atelier-card" aria-label="Recoger en Atelier">
            <div class="card-heading-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 10V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V10M3 10h18v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-6 0V10ZM5 13.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5.5"
                />
              </svg>
              <h2>Recoger en Atelier</h2>
            </div>

            <p class="atelier-address">Blvd. Independencia #1420, Col. Campestre.</p>
            <p class="atelier-note">Sin costo adicional.</p>
          </section>

          <!-- Tarjeta Horario & Fecha -->
          <section class="delivery-card schedule-card" aria-label="Horario y fecha de entrega">
            <div class="schedule-header">
              <div class="schedule-heading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path stroke-linecap="round" d="M12 7v5l3 2" />
                </svg>
                <h2>Horario &amp; Fecha de Corte y Entrega</h2>
              </div>

              <span class="freshness-label">Frescura Garantizada</span>
            </div>

            <div class="schedule-grid">
              <div class="field-group">
                <label for="fecha-entrega" class="field-label">FECHA DE ENTREGA *</label>
                <input
                  id="fecha-entrega"
                  type="text"
                  value="11 / 10 / 2026"
                  class="field-control"
                  readonly
                />
                <p class="field-hint field-hint-warm">
                  Entregas el mismo día ordenando antes de las 13:00 hrs
                </p>
              </div>

              <div class="field-group">
                <label for="franja-horaria" class="field-label">FRANJA HORARIA PREFERIDA *</label>
                <div class="select-wrap">
                  <select id="franja-horaria" class="field-control field-select">
                    <option v-for="franja in franjasHorarias" :key="franja" :value="franja">
                      {{ franja }}
                    </option>
                  </select>
                </div>
                <p class="field-hint">
                  Rutas agrupadas por zona para proteger la hidratación botánica.
                </p>
              </div>
            </div>
          </section>

          <!-- Acciones inferiores -->
          <div class="delivery-actions">
            <RouterLink to="/carrito" class="back-link">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 8H3m0 0 4-4M3 8l4 4" />
              </svg>
              <span>Volver a Revisar Carrito</span>
            </RouterLink>

            <RouterLink to="/compra/pago" class="next-btn">
              <span>Continuar a Método de Pago</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8h10m0 0L9 4m4 4-4 4" />
              </svg>
            </RouterLink>
          </div>
        </div>

        <!-- COLUMNA DERECHA: RESUMEN -->
        <aside class="delivery-sidebar" aria-label="Resumen del pedido">
          <div class="summary-card">
            <div class="summary-header">
              <h2>Resumen del Pedido</h2>
              <span class="item-count-pill">1 Ítem</span>
            </div>

            <div class="summary-item">
              <div class="summary-thumb">
                <img :src="resumenArticulo.image" :alt="resumenArticulo.name" />
              </div>

              <div class="summary-item-info">
                <span class="summary-eyebrow">{{ resumenArticulo.badge }}</span>
                <h3 class="summary-item-name">{{ resumenArticulo.name }}</h3>
                <p class="summary-item-detail">{{ resumenArticulo.detail }}</p>

                <div class="summary-item-meta">
                  <span class="summary-qty">Cant: {{ resumenArticulo.quantity }}</span>
                  <span class="summary-item-price">
                    {{ resumenArticulo.price }} <span class="summary-currency">MXN</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="summary-breakdown">
              <div class="breakdown-row">
                <span>Subtotal Flores</span>
                <span class="breakdown-value">$1,250.00 MXN</span>
              </div>

              <div class="breakdown-row">
                <span class="breakdown-with-icon">
                  <span>Envío Climatizado Torreón</span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.5" />
                    <path stroke-linecap="round" d="M8 7.2v3.6M8 5.2h.01" />
                  </svg>
                </span>
                <span class="breakdown-value">$120.00 MXN</span>
              </div>

              <div class="breakdown-row">
                <span>Tarjeta Caligrafiada</span>
                <span class="breakdown-free">Sin costo</span>
              </div>
            </div>

            <div class="summary-total">
              <div class="total-label-block">
                <span class="total-label">Total a Pagar</span>
                <span class="total-tax-note">Impuestos de ley incluidos</span>
              </div>

              <div class="total-amount-block">
                <span class="total-amount">$1,370.00</span>
                <span class="total-currency">MXN</span>
              </div>
            </div>
          </div>

          <div class="help-card">
            <div class="help-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 13v-1a8 8 0 0 1 16 0v1" />
                <rect x="3" y="12" width="3.5" height="6" rx="1.5" />
                <rect x="17.5" y="12" width="3.5" height="6" rx="1.5" />
                <path stroke-linecap="round" d="M17.5 18a3.5 3.5 0 0 1-3.5 3h-2" />
              </svg>
            </div>

            <div class="help-copy">
              <p class="help-title">¿Dudas con tu entrega?</p>
              <p class="help-text">
                Contáctanos vía WhatsApp al <strong>871 720 4400</strong>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #ffffff;
  --z-bg-input: #f2efe8;
  --z-bg-help: #efece4;
  --z-bg-blush: #f7e6de;

  --z-border: #eae4da;
  --z-border-strong: #ddd6c8;

  --z-text-primary: #1a241e;
  --z-text-secondary: #5c635e;
  --z-text-muted: #8b8f8b;

  --z-accent-forest: #173322;
  --z-accent-forest-hover: #214730;
  --z-accent-terracotta: #8e563d;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 20px rgba(23, 51, 34, 0.04);
  --z-shadow-summary: 0 10px 28px rgba(23, 51, 34, 0.06);

  --z-transition: 0.22s ease;
}

.delivery-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 2rem 1rem 4rem;
}

.delivery-container {
  max-width: 1180px;
  margin: 0 auto;
}

.delivery-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

/* Columna izquierda */
.delivery-main {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.delivery-header {
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--z-border);
}

.delivery-title {
  margin: 0 0 0.45rem;
  font-family: var(--z-font-serif);
  font-size: clamp(2rem, 3.2vw, 2.5rem);
  font-weight: 500;
  line-height: 1.1;
  color: var(--z-accent-forest);
}

.delivery-subtitle {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
}

.delivery-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.4rem 1.35rem;
  box-shadow: var(--z-shadow-card);
}

/* Tarjeta Recoger en Atelier */
.card-heading-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.5rem;
}

.card-heading-row svg {
  width: 18px;
  height: 18px;
  color: var(--z-accent-forest);
  flex-shrink: 0;
}

.card-heading-row h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.18rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.atelier-address,
.atelier-note {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.6;
  color: var(--z-text-secondary);
}

/* Tarjeta Horario y Fecha */
.schedule-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--z-border);
  margin-bottom: 1.25rem;
}

.schedule-heading {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.schedule-heading svg {
  width: 18px;
  height: 18px;
  color: var(--z-accent-terracotta);
  flex-shrink: 0;
}

.schedule-heading h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.freshness-label {
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--z-text-secondary);
}

.schedule-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.field-control {
  width: 100%;
  padding: 0.8rem 0.95rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-input);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  transition: border-color var(--z-transition), background-color var(--z-transition);
}

.field-control:focus {
  outline: none;
  border-color: var(--z-accent-forest);
  background-color: var(--z-bg-surface);
}

.field-select {
  cursor: pointer;
}

.field-hint {
  margin: 0;
  font-size: 0.68rem;
  line-height: 1.45;
  color: var(--z-text-muted);
}

.field-hint-warm {
  color: var(--z-accent-terracotta);
}

/* Acciones inferiores */
.delivery-actions {
  display: flex;
  flex-direction: column-reverse;
  align-items: stretch;
  gap: 1rem;
  padding-top: 0.5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: var(--z-text-secondary);
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 500;
  transition: color var(--z-transition);
}

.back-link:hover {
  color: var(--z-accent-forest);
}

.back-link svg {
  width: 14px;
  height: 14px;
}

.next-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.92rem 1.75rem;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 500;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.next-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.next-btn svg {
  width: 14px;
  height: 14px;
}

/* Columna derecha: Resumen */
.delivery-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.summary-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.4rem;
  box-shadow: var(--z-shadow-summary);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--z-border);
}

.summary-header h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.item-count-pill {
  padding: 0.22rem 0.6rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-blush);
  color: var(--z-accent-terracotta);
  font-size: 0.68rem;
  font-weight: 600;
}

.summary-item {
  display: grid;
  grid-template-columns: 74px 1fr;
  gap: 0.95rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid var(--z-border);
}

.summary-thumb {
  width: 74px;
  height: 74px;
  border-radius: var(--z-radius-sm);
  overflow: hidden;
  background-color: var(--z-bg-input);
}

.summary-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.summary-item-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.summary-eyebrow {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-accent-terracotta);
}

.summary-item-name {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--z-accent-forest);
}

.summary-item-detail {
  margin: 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.summary-item-meta {
  margin-top: auto;
  padding-top: 0.35rem;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.summary-qty {
  font-size: 0.7rem;
  color: var(--z-text-muted);
}

.summary-item-price {
  font-family: var(--z-font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.summary-currency {
  font-family: var(--z-font-sans);
  font-size: 0.58rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.summary-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--z-border);
}

.breakdown-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  color: var(--z-text-secondary);
}

.breakdown-with-icon {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.breakdown-with-icon svg {
  width: 13px;
  height: 13px;
  color: var(--z-text-muted);
  flex-shrink: 0;
}

.breakdown-value {
  font-weight: 500;
  color: var(--z-text-primary);
}

.breakdown-free {
  font-weight: 500;
  color: var(--z-accent-terracotta);
}

.summary-total {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.total-label-block {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.total-label {
  font-family: var(--z-font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.total-tax-note {
  font-size: 0.66rem;
  line-height: 1.3;
  color: var(--z-text-muted);
}

.total-amount-block {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
}

.total-amount {
  font-family: var(--z-font-serif);
  font-size: 1.55rem;
  font-weight: 600;
  line-height: 1;
  color: var(--z-accent-forest);
}

.total-currency {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--z-accent-terracotta);
}

/* Tarjeta de ayuda WhatsApp */
.help-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.2rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-help);
}

.help-icon {
  color: var(--z-accent-forest);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.help-icon svg {
  width: 20px;
  height: 20px;
}

.help-copy {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.help-title {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.help-text {
  margin: 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.help-text strong {
  font-weight: 600;
  color: var(--z-text-primary);
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .delivery-page {
    padding: 2.25rem 1.5rem 4.5rem;
  }

  .delivery-card {
    padding: 1.65rem 1.75rem;
  }

  .schedule-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.35rem;
  }

  .delivery-actions {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

@media (min-width: 1024px) {
  .delivery-page {
    padding: 2.75rem 2rem 5rem;
  }

  .delivery-layout {
    grid-template-columns: 1fr 360px;
    gap: 2.5rem;
  }

  .delivery-sidebar {
    position: sticky;
    top: 1.5rem;
  }
}
</style>
