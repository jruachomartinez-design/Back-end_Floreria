<template>
  <div class="inicio-page">
    <!-- 1. HERO SECTION -->
    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-content">
          <span class="eyebrow">
            <span class="line"></span> EDICIÓN FLORAL SELECTA
          </span>
          <h1 class="hero-title">
            Las flores más<br />
            selectas<br />
            para esa persona<br />
            <span class="italic-accent">especial</span>
          </h1>
          <p class="hero-description">
            Arreglos botánicos diseñados a mano con flores recién cortadas de invernaderos selectos.
            Transformamos la emoción y la belleza orgánica en experiencias inolvidables.
          </p>
          <RouterLink to="/flores" class="btn-primary">
            VER MÁS / EXPLORAR
          </RouterLink>
        </div>

        <div class="hero-media">
          <div class="hero-image-frame">
            <img
    :src="imagenInicio"
    alt="Arreglo floral artesanal"
  />
          </div>

          <!-- Sello circular exacto al prototipo -->
          <div class="seal-badge" aria-hidden="true">
            <svg viewBox="0 0 100 100" class="seal-svg">
              <defs>
                <path
                  id="sealRing"
                  d="M 50, 50 m -33, 0 a 33,33 0 1,1 66,0 a 33,33 0 1,1 -66,0"
                />
              </defs>
              <circle cx="50" cy="50" r="47" fill="#182C22" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.6" />
              <text fill="#EAE5DA" font-size="6.3" font-weight="600" letter-spacing="2.3">
                <textPath href="#sealRing" startOffset="0%">
                  CORTE ARTESANAL • A ORIGEN •
                </textPath>
              </text>
              <!-- Z central y flor -->
              <text
                x="50"
                y="45"
                text-anchor="middle"
                fill="#C8AD82"
                font-family="Playfair Display, serif"
                font-size="11"
                font-style="italic"
              >
                Z
              </text>
              <path
                d="M50 49c-3.2 2.8-4.2 5.8-4.2 8.2a4.2 4.2 0 0 0 8.4 0c0-2.4-1-5.4-4.2-8.2Zm0 5.5v8.5"
                fill="none"
                stroke="#C8AD82"
                stroke-width="1.3"
                stroke-linecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. CATÁLOGO DE TEMPORADA -->
    <section class="catalog-section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow-center">CATÁLOGO DE TEMPORADA</span>
          <h2 class="section-title">
            Las mejores flores para esa persona<br />
            especial
          </h2>
          <div class="title-divider dark"></div>
          <p class="section-subtitle">
            Variedades seleccionadas con dedicación botánica para celebrar momentos auténticos<br class="desktop-br" />
            y duraderos.
          </p>
        </div>

        <p v-if="cargando" class="estado-catalogo">Cargando arreglos de temporada...</p>

        <div v-else-if="error" class="estado-catalogo estado-error">
          <p>{{ error }}</p>
          <button type="button" class="btn-reintentar" @click="cargarCatalogo">Reintentar</button>
        </div>

        <p v-else-if="catalogoFlores.length === 0" class="estado-catalogo">
          Aún no hay arreglos publicados en el catálogo.
        </p>

        <div v-else class="cards-grid">
          <article v-for="flor in catalogoFlores" :key="flor.id" class="flower-card">
            <div class="card-image-wrap">
              <span class="tag-pill">{{ flor.category?.name || 'Zantedeschia' }}</span>
              <button
                v-if="!auth.esAdmin"
                class="fav-btn"
                :class="{ 'is-fav': esFavorito(flor.id) }"
                :disabled="togglingFavorito === flor.id"
                @click="toggleFavorito(flor)"
                aria-label="Agregar a favoritos"
              >
                <svg
                  viewBox="0 0 24 24"
                  :fill="esFavorito(flor.id) ? 'currentColor' : 'none'"
                  stroke="currentColor"
                  stroke-width="1.7"
                >
                  <path
                    d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                  />
                </svg>
              </button>
              <img :src="flor.image_url || imagenInicio" :alt="flor.name" />
            </div>

            <div class="card-body">
              <h3>{{ flor.name }}</h3>
              <p>{{ flor.description || 'Arreglo artesanal seleccionado en nuestro atelier.' }}</p>
              <div class="card-footer">
                <span class="price">Desde ${{ formatearPrecio(flor.price) }} MXN</span>
                <RouterLink :to="`/flores/${flor.id}`" class="more-link">
                  VER MÁS →
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. ¿POR QUÉ SOMOS UNA DE LAS MEJORES OPCIONES? -->
    <section class="benefits-section">
      <div class="container">
        <div class="section-header compact">
          <h2 class="section-title">
            ¿Por qué somos una de las mejores<br />
            opciones?
          </h2>
          <div class="title-divider dark"></div>
        </div>

        <div class="benefits-grid">
          <div v-for="item in beneficios" :key="item.titulo" class="benefit-card">
            <img :src="item.imagen" :alt="item.titulo" class="benefit-thumb" />
            <div class="benefit-info">
              <h4>{{ item.titulo }}</h4>
              <p>{{ item.texto }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. BANNER DE CONTACTO -->
    <section class="cta-banner-section">
      <div class="container">
        <div class="cta-banner">
          <!-- Marca de agua circular superior derecha -->
          <svg class="banner-watermark" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="88" fill="none" stroke="#ffffff" stroke-width="15" />
            <path d="M100 44c-25 22-34 48-34 68a34 34 0 0 0 68 0c0-20-9-46-34-68Z" fill="#ffffff" />
          </svg>

          <p class="cta-text">
            Para más información o para resolver cualquier<br class="desktop-br" />
            duda, por favor envíe un mensaje
          </p>

          <a href="tel:+528717204400" class="cta-phone-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L9 10.7a16 16 0 0 0 4.3 4.3l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z" />
            </svg>
            <span>+52 871 720 4400</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 5. COMPROMISO Y FILOSOFÍA -->
    <section id="nosotros" class="philosophy-section">
      <div class="container philosophy-grid">
        <div class="philosophy-content">
          <span class="eyebrow-gold">COMPROMISO Y FILOSOFÍA</span>
          <h2 class="section-title left">
            Las flores ideales para esa<br />
            persona especial están<br />
            aquí
          </h2>
          <p class="lead-p">
            Nuestro compromiso con nuestros clientes es llevar a su alcance una gran variedad de flores
            frescas al alcance de sus manos, cultivadas con respeto a los ciclos de la tierra y preparadas
            con sensibilidad estética de alta escuela.
          </p>
          <p class="secondary-p">
            En Zantedeschia no concebimos los arreglos como mercancía, sino como mensajeros de memoria.
            Cada tallo es desespinado, nutrido y armonizado a mano para que llegue en plenitud radiante al
            momento de abrir la puerta.
          </p>
        </div>

        <div class="philosophy-media atelier-img">
          <img :src="imagenFlores" alt="Arreglo de rosas y orquídeas del atelier" />
          <blockquote class="quote-card">
            <p>
              “Cada ramo es una poesía visual donde conviven tallos vivos y calidez humana.”
            </p>
            <footer>— MAESTRAS FLORISTAS ZANTEDESCHIA</footer>
          </blockquote>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { obtenerProductos } from '@/services/productosService'
import {
  obtenerFavoritosDeUsuario,
  agregarFavorito,
  eliminarFavorito,
} from '@/services/favoritosService'
import imagenInicio from '@/assets/imagenes/imagenes-InicioVista/imagen-vista-inicio.png'
import imagenFlores from '@/assets/imagenes/imagenes-InicioVista/flores-inicio.jpg'

const router = useRouter()
const auth = useAuthStore()

const catalogoFlores = ref([])
const cargando = ref(true)
const error = ref('')
const favoritosPorProducto = ref({})
const togglingFavorito = ref(null)

function formatearPrecio(precio) {
  return Number(precio || 0).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function esFavorito(productId) {
  return Boolean(favoritosPorProducto.value[productId])
}

async function cargarCatalogo() {
  cargando.value = true
  error.value = ''
  try {
    const productos = await obtenerProductos()
    catalogoFlores.value = productos.filter((p) => p.is_active !== false).slice(0, 4)

    if (auth.estaLogueado && auth.userId) {
      try {
        const favoritos = await obtenerFavoritosDeUsuario(auth.userId)
        const mapa = {}
        for (const fav of favoritos) {
          const prodId = fav.productId ?? fav.product?.id
          if (prodId) mapa[prodId] = fav.id
        }
        favoritosPorProducto.value = mapa
      } catch {
        favoritosPorProducto.value = {}
      }
    } else {
      favoritosPorProducto.value = {}
    }
  } catch {
    error.value =
      'No pudimos cargar el catálogo en este momento. Verifica que el servidor esté encendido.'
  } finally {
    cargando.value = false
  }
}

async function toggleFavorito(flor) {
  if (!auth.estaLogueado || !auth.userId) {
    router.push({ name: 'iniciar-sesion', query: { redirect: '/' } })
    return
  }
  if (togglingFavorito.value === flor.id) return

  togglingFavorito.value = flor.id
  try {
    const favoriteId = favoritosPorProducto.value[flor.id]
    if (favoriteId) {
      await eliminarFavorito(favoriteId)
      const copia = { ...favoritosPorProducto.value }
      delete copia[flor.id]
      favoritosPorProducto.value = copia
    } else {
      const creado = await agregarFavorito(auth.userId, flor.id)
      favoritosPorProducto.value = {
        ...favoritosPorProducto.value,
        [flor.id]: creado.id,
      }
    }
  } catch (err) {
    error.value = err.message || 'No se pudo actualizar favoritos.'
  } finally {
    togglingFavorito.value = null
  }
}

onMounted(cargarCatalogo)

const beneficios = [
  {
    titulo: 'Las mejores flores de calidad',
    texto:
      'Selección matutina con hidratación fría garantizada para preservar frescura y aroma por días prolongados.',
    imagen:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=300&q=80',
  },
  {
    titulo: 'Los mejores detalles están aquí',
    texto:
      'Empaque artesanal ecológico, sellos lacrados en cera y tarjeta caligráfica con tu mensaje personalizado.',
    imagen:
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=300&q=80',
  },
  {
    titulo: 'Entrega puntual garantizada',
    texto:
      'Vehículos climatizados que cuidan la temperatura botánica y rastreo en tiempo real hasta su destino final.',
    imagen:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=80',
  },
]
</script>

<style scoped>
.inicio-page {
  font-family: 'Plus Jakarta Sans', sans-serif;
  color: #182920;
  background-color: #faf8f4;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* --- 1. HERO --- */
.hero-section {
  background-color: #f6f4ef;
  padding: 4.5rem 0 5.5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 0.96fr 1.04fr;
  align-items: center;
  gap: 3.5rem;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #b5895a;
  margin-bottom: 1.35rem;
}

.eyebrow .line {
  width: 24px;
  height: 1px;
  background-color: #b5895a;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.55rem, 4.1vw, 3.65rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: #182920;
  margin: 0 0 1.45rem;
}

.hero-title .italic-accent {
  font-style: italic;
  font-weight: 400;
  color: #b5895a;
}

.hero-description {
  font-size: 0.88rem;
  line-height: 1.72;
  color: #6b726d;
  max-width: 445px;
  margin: 0 0 2.15rem;
}

.btn-primary {
  display: inline-block;
  background-color: #182c22;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  padding: 1rem 2.1rem;
  border-radius: 2px;
  transition: background-color 0.25s ease, transform 0.2s ease;
}

.btn-primary:hover {
  background-color: #244032;
  transform: translateY(-2px);
}

.hero-media {
  position: relative;
}

.hero-image-frame {
  background-color: #ffffff;
  padding: 12px;
  border-radius: 14px;
  box-shadow: 0 20px 45px rgba(24, 44, 34, 0.08);
}

.hero-image-frame img {
  width: 100%;
  height: 435px;
  object-fit: cover;
  border-radius: 9px;
  display: block;
}

.seal-badge {
  position: absolute;
  bottom: -20px;
  right: -18px;
  width: 108px;
  height: 108px;
  border-radius: 50%;
  background-color: #ffffff;
  padding: 4px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
}

.seal-svg {
  width: 100%;
  height: 100%;
  display: block;
}

/* --- 2. CATÁLOGO --- */
.catalog-section {
  padding: 5.5rem 0 4.5rem;
}

.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 3.25rem;
}

.section-header.compact {
  margin-bottom: 2.85rem;
}

.eyebrow-center {
  display: block;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #b5895a;
  margin-bottom: 0.65rem;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.9rem, 2.9vw, 2.4rem);
  font-weight: 600;
  line-height: 1.18;
  color: #182920;
  margin: 0;
}

.title-divider {
  width: 44px;
  height: 1.5px;
  background-color: #182c22;
  margin: 0.95rem auto 1.15rem;
}

.section-subtitle {
  font-size: 0.84rem;
  line-height: 1.65;
  color: #7c827d;
  margin: 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.4rem;
  align-items: start;
}

.flower-card {
  background-color: #ffffff;
  border: 1px solid #ece8df;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(24, 44, 34, 0.035);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.flower-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 32px rgba(24, 44, 34, 0.08);
}

.card-image-wrap {
  position: relative;
  height: 255px;
}

.card-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tag-pill {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: rgba(255, 255, 255, 0.95);
  color: #182c22;
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.34rem 0.65rem;
  border-radius: 3px;
}

.fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: #ffffff;
  border: none;
  color: #7c827d;
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, color 0.2s;
}

.fav-btn:hover {
  transform: scale(1.08);
}

.fav-btn.is-fav {
  color: #c0392b;
}

.card-body {
  padding: 1.25rem 1.15rem 1.05rem;
}

.card-body h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 0.5rem;
  color: #182920;
}

.card-body p {
  font-size: 0.75rem;
  line-height: 1.55;
  color: #7e8480;
  margin: 0 0 1.25rem;
}

.card-footer {
  padding-top: 0.8rem;
  border-top: 1px solid #f1ede4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.price {
  font-size: 0.72rem;
  font-weight: 500;
  color: #4a4f4c;
}

.more-link {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #182c22;
  text-decoration: none;
}

.more-link:hover {
  text-decoration: underline;
}

/* --- 3. BENEFICIOS --- */
.benefits-section {
  padding: 3.75rem 0 4.5rem;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.4rem;
}

.benefit-card {
  background-color: #ffffff;
  border: 1px solid #ece8df;
  border-radius: 8px;
  padding: 1.15rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  box-shadow: 0 4px 16px rgba(24, 44, 34, 0.03);
}

.benefit-thumb {
  width: 76px;
  height: 76px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
}

.benefit-info h4 {
  font-family: 'Playfair Display', serif;
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.25;
  margin: 0 0 0.4rem;
  color: #182920;
}

.benefit-info p {
  font-size: 0.73rem;
  line-height: 1.52;
  color: #7e8480;
  margin: 0;
}

/* --- 4. BANNER CONTACTO --- */
.cta-banner-section {
  padding: 1rem 0 5.25rem;
}

.cta-banner {
  background-color: #12271d;
  color: #f6f4ef;
  border-radius: 10px;
  padding: 2.75rem 3.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(18, 39, 29, 0.14);
}

.banner-watermark {
  position: absolute;
  right: 22px;
  top: 42%;
  transform: translateY(-50%);
  width: 225px;
  height: 225px;
  opacity: 0.055;
  pointer-events: none;
}

.cta-text {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.25rem, 2.15vw, 1.62rem);
  font-weight: 500;
  line-height: 1.34;
  margin: 0;
  z-index: 1;
}

.cta-phone-btn {
  background-color: #ffffff;
  color: #12271d;
  text-decoration: none;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.8rem 1.35rem;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  white-space: nowrap;
  z-index: 1;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
  transition: transform 0.2s ease;
}

.cta-phone-btn:hover {
  transform: scale(1.03);
}

.cta-phone-btn svg {
  width: 14px;
  height: 14px;
}

/* --- 5. COMPROMISO Y FILOSOFÍA --- */
.philosophy-section {
  padding: 2.25rem 0 6.5rem;
}

.philosophy-grid {
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 3rem;
  align-items: center;
}

/* Sin esto, la foto (más ancha que la pantalla) estira la columna del grid en celular. */
.philosophy-grid > * {
  min-width: 0;
}

.eyebrow-gold {
  display: block;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #c47d4e;
  margin-bottom: 0.85rem;
}

.section-title.left {
  text-align: left;
  margin-bottom: 1.45rem;
}

.philosophy-content .lead-p {
  font-size: 0.88rem;
  line-height: 1.75;
  color: #4e5550;
  margin: 0 0 1.15rem;
}

.philosophy-content .secondary-p {
  font-size: 0.78rem;
  line-height: 1.75;
  color: #7e8480;
  margin: 0;
}

.philosophy-media {
  position: relative;
  max-width: 400px;
  margin-left: auto;
}

.atelier-img img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 16px 38px rgba(24, 44, 34, 0.08);
}

.quote-card {
  position: absolute;
  bottom: -18px;
  left: -30px;
  max-width: 260px;
  background: #fff;
  padding: 1rem 1.25rem;
  border-radius: 4px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.07);
}

.quote-card p {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: 0.92rem;
  line-height: 1.48;
  color: #242e28;
  margin: 0 0 0.6rem;
}

.quote-card footer {
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: #8d928e;
}

/* --- RESPONSIVE: TABLET (<= 1024px) --- */
@media (max-width: 1024px) {
  .desktop-br {
    display: none;
  }

  .cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .benefits-grid,
  .hero-grid,
  .philosophy-grid {
    grid-template-columns: 1fr;
    gap: 2.75rem;
  }

  .quote-card {
    left: 16px;
    bottom: -20px;
  }
}

/* --- RESPONSIVE: CELULAR (<= 640px) --- */
@media (max-width: 640px) {
  .container {
    padding: 0 1.25rem;
  }

  .hero-section {
    padding: 2.75rem 0 3.75rem;
  }

  .hero-image-frame img {
    height: 295px;
  }

  .seal-badge {
    width: 88px;
    height: 88px;
    right: 6px;
    bottom: -16px;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }

  .cta-banner {
    flex-direction: column;
    text-align: center;
    padding: 2.2rem 1.5rem;
  }

  .philosophy-media {
    max-width: 100%;
  }

  .atelier-img img {
    height: 265px;
  }

  .quote-card {
    position: static;
    margin-top: 1rem;
    max-width: 100%;
  }
}

.estado-catalogo {
  text-align: center;
  color: #7c827d;
  font-size: 0.9rem;
  padding: 2.5rem 1rem;
}

.estado-error {
  color: #8b2635;
}

.btn-reintentar {
  margin-top: 0.85rem;
  padding: 0.55rem 1.25rem;
  border: 1px solid #182c22;
  background-color: transparent;
  color: #182c22;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-radius: 3px;
  cursor: pointer;
}

.btn-reintentar:hover {
  background-color: #182c22;
  color: #ffffff;
}
</style>