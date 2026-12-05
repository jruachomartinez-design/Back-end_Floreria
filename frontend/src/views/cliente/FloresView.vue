<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useCarritoStore } from '@/stores/carrito'

import ramoNupcialBianca from '@/assets/imagenes/imagenes-CatalogoVista/ramo-nupcial-bianca.jpg'
import bouquetRosasRedNaomi from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'
import jarronGirasolesSilvestres from '@/assets/imagenes/imagenes-CatalogoVista/jarron-girasoles-silvestres.jpg'
import sombrereraPeoniasSarah from '@/assets/imagenes/imagenes-CatalogoVista/sombrerera-peonias-sarah.jpg'
import orquideaDobleTallo from '@/assets/imagenes/imagenes-CatalogoVista/orquidea-doble-tallo.jpg'
import sombrereraRosasDoble from '@/assets/imagenes/imagenes-CatalogoVista/sombrerera-rosas-doble.jpg'

import floresInicio from '@/assets/imagenes/imagenes-InicioVista/flores-inicio.jpg'
import imagenInicio from '@/assets/imagenes/imagenes-InicioVista/imagen-vista-inicio.png'
import macetaBlanca from '@/assets/imagenes/imagenes-NosotrosVista/maceta-blanca.png'
import manosConArreglo from '@/assets/imagenes/imagenes-NosotrosVista/manos-con-arreglo.png'
import preparandoArreglo from '@/assets/imagenes/imagenes-NosotrosVista/preparando-arreglo.png'

const FAVORITES_STORAGE_KEY = 'zantedeschia_favoritos'
const ITEMS_PER_PAGE = 6

const PRECIO_MIN_LIMITE = 300
const PRECIO_MAX_LIMITE = 3500
const PRECIO_STEP = 50
const PRECIO_MIN_DEFAULT = 350
const PRECIO_MAX_DEFAULT = 2400

const TONALIDADES_BOTANICAS = [
  { id: 'blanco', label: 'Blanco', colorVar: 'var(--z-swatch-blanco)', hasBorder: true },
  { id: 'rosa', label: 'Rosa', colorVar: 'var(--z-swatch-rosa)', hasBorder: false },
  { id: 'rojo', label: 'Rojo', colorVar: 'var(--z-swatch-rojo)', hasBorder: false },
  { id: 'amarillo', label: 'Amarillo', colorVar: 'var(--z-swatch-amarillo)', hasBorder: false },
  { id: 'coral', label: 'Coral', colorVar: 'var(--z-swatch-coral)', hasBorder: false },
]

const CANTIDADES_FLORES = [
  { id: '12', label: '12 tallos (Petite)' },
  { id: '24', label: '24 tallos (Clásico Atelier)' },
  { id: '50', label: '50 tallos (Gran Porte)' },
  { id: '100', label: '100 tallos (Majestuoso)' },
  { id: 'jarron-sombrerera', label: 'Arreglos en Jarrón & Sombrerera' },
]

const CATEGORIAS_CATALOGO = ['Aniversario', 'Cumpleaños', 'Agradecimiento', 'Nupcial']

const OPCIONES_ORDEN = [
  { value: 'populares', label: 'Más populares' },
  { value: 'precio-asc', label: 'Menor precio' },
  { value: 'precio-desc', label: 'Mayor precio' },
  { value: 'nombre-asc', label: 'Nombre A - Z' },
]

const CATALOGO_FLORES = [
  {
    id: 1,
    collection: 'COLECCIÓN NUPCIAL',
    name: 'Ramo Nupcial Bianca',
    badge: 'CUMPLEAÑOS',
    description:
      'Callas holandesas blancas, rosas inglesas de jardín y finos toques de eucalipto plateado.',
    price: 1650,
    image_url: ramoNupcialBianca,
    category: 'Nupcial',
    tone: 'blanco',
    stemGroup: '24',
    popularity: 24,
    is_available: true,
  },
  {
    id: 2,
    collection: 'ROSAS DE EXPORTACIÓN',
    name: 'Bouquet 24 Rosas Red Naomi',
    badge: 'ANIVERSARIO',
    description:
      'Rosas rojas aterciopeladas de botón extra grande con lazo de satén verde bosque.',
    price: 1250,
    image_url: bouquetRosasRedNaomi,
    category: 'Aniversario',
    tone: 'rojo',
    stemGroup: '24',
    popularity: 23,
    is_available: true,
  },
  {
    id: 3,
    collection: 'COMPOSICIONES EN JARRÓN',
    name: 'Jarrón Girasoles Silvestres',
    badge: 'AGRADECIMIENTO',
    description:
      'Girasoles de cultivo sustentable combinados con manzanilla fresca en jarrón ahumado.',
    price: 890,
    image_url: jarronGirasolesSilvestres,
    category: 'Agradecimiento',
    tone: 'amarillo',
    stemGroup: 'jarron-sombrerera',
    popularity: 22,
    is_available: true,
  },
  {
    id: 4,
    collection: 'SOMBRERERAS DE LUJO',
    name: 'Sombrerera Peonías Sarah',
    badge: 'EDICIÓN LIMITADA',
    description:
      'Caja cilíndrica salvia con peonías holandesas rosadas de apertura lenta y moño marfil.',
    price: 1980,
    image_url: sombrereraPeoniasSarah,
    category: 'Cumpleaños',
    tone: 'rosa',
    stemGroup: 'jarron-sombrerera',
    popularity: 21,
    is_available: true,
  },
  {
    id: 5,
    collection: 'PLANTAS & ORQUÍDEAS',
    name: 'Orquídea Doble Tallo',
    badge: 'LARGA DURACIÓN',
    description:
      'Phalaenopsis blanca pura montada sobre maceta de cerámica mate con musgo vivo.',
    price: 1450,
    image_url: orquideaDobleTallo,
    category: 'Agradecimiento',
    tone: 'blanco',
    stemGroup: 'jarron-sombrerera',
    popularity: 20,
    is_available: true,
  },
  {
    id: 6,
    collection: 'ROSAS',
    name: 'Rosas rojas y rosas Doble Tallo',
    badge: 'LARGA DURACIÓN',
    description:
      'Selección de rosas rojas y rosadas de exportación presentadas en sombrerera rosa pastel.',
    price: 1450,
    image_url: sombrereraRosasDoble,
    category: 'Cumpleaños',
    tone: 'rosa',
    stemGroup: 'jarron-sombrerera',
    popularity: 19,
    is_available: true,
  },
  {
    id: 7,
    collection: 'COLECCIÓN ATELIER',
    name: 'Ramo Alcatraces Zantedeschia',
    badge: 'NUPCIAL',
    description:
      'Tallos esculturales de alcatraz marfil con follaje de olivo y envoltura artesanal de lino.',
    price: 1380,
    image_url: ramoNupcialBianca,
    category: 'Nupcial',
    tone: 'blanco',
    stemGroup: '12',
    popularity: 18,
    is_available: true,
  },
  {
    id: 8,
    collection: 'ROSAS DE EXPORTACIÓN',
    name: 'Gran Ramo 50 Rosas Carmesí',
    badge: 'ANIVERSARIO',
    description:
      'Cincuenta tallos de rosa ecuatoriana de botón abierto en papel encerado tono marfil.',
    price: 2150,
    image_url: bouquetRosasRedNaomi,
    category: 'Aniversario',
    tone: 'rojo',
    stemGroup: '50',
    popularity: 17,
    is_available: true,
  },
  {
    id: 9,
    collection: 'ESTACIÓN SOLAR',
    name: 'Bouquet Sol de Toscana',
    badge: 'CUMPLEAÑOS',
    description:
      'Girasoles dorados, craspedias y manzanilla silvestre hidratados en corte matutino.',
    price: 680,
    image_url: jarronGirasolesSilvestres,
    category: 'Cumpleaños',
    tone: 'amarillo',
    stemGroup: '12',
    popularity: 16,
    is_available: true,
  },
  {
    id: 10,
    collection: 'JARDÍN INGLÉS',
    name: 'Ramo Peonías & Ranúnculos Coral',
    badge: 'EDICIÓN LIMITADA',
    description:
      'Armonía botánica en tonos coral y durazno con ranúnculos italianos y rosas de jardín.',
    price: 1590,
    image_url: floresInicio,
    category: 'Aniversario',
    tone: 'coral',
    stemGroup: '24',
    popularity: 15,
    is_available: true,
  },
  {
    id: 11,
    collection: 'COMPOSICIONES DE AUTOR',
    name: 'Centro de Mesa Brisa Matutina',
    badge: 'AGRADECIMIENTO',
    description:
      'Jarrón cerámico artesanal con hortensias blancas, lisianthus y verdes aromáticos.',
    price: 1290,
    image_url: macetaBlanca,
    category: 'Agradecimiento',
    tone: 'blanco',
    stemGroup: 'jarron-sombrerera',
    popularity: 14,
    is_available: true,
  },
  {
    id: 12,
    collection: 'SOMBRERERAS DE LUJO',
    name: 'Sombrerera Rosas Coral Sunset',
    badge: 'CUMPLEAÑOS',
    description:
      'Rosas tono coral cálido acompañadas de astilbe y eucalipto dólar en caja rígida.',
    price: 1740,
    image_url: manosConArreglo,
    category: 'Cumpleaños',
    tone: 'coral',
    stemGroup: 'jarron-sombrerera',
    popularity: 13,
    is_available: true,
  },
  {
    id: 13,
    collection: 'COLECCIÓN MAJESTUOSO',
    name: 'Ramo 100 Rosas Atelier Noir',
    badge: 'ANIVERSARIO',
    description:
      'Cien rosas Red Naomi seleccionadas tallo a tallo para declaraciones inolvidables.',
    price: 2380,
    image_url: bouquetRosasRedNaomi,
    category: 'Aniversario',
    tone: 'rojo',
    stemGroup: '100',
    popularity: 12,
    is_available: true,
  },
  {
    id: 14,
    collection: 'PETITE BOTÁNICO',
    name: 'Ramo Petite Tulipanes Rosa',
    badge: 'AGRADECIMIENTO',
    description:
      'Doce tulipanes holandeses rosados envueltos en papel libre de ácido y listón de seda.',
    price: 540,
    image_url: sombrereraPeoniasSarah,
    category: 'Agradecimiento',
    tone: 'rosa',
    stemGroup: '12',
    popularity: 11,
    is_available: true,
  },
  {
    id: 15,
    collection: 'COLECCIÓN NUPCIAL',
    name: 'Bouquet Cascada Marfil',
    badge: 'NUPCIAL',
    description:
      'Composición orgánica de cincuenta tallos con orquídeas phalaenopsis y rosas crema.',
    price: 2290,
    image_url: orquideaDobleTallo,
    category: 'Nupcial',
    tone: 'blanco',
    stemGroup: '50',
    popularity: 10,
    is_available: true,
  },
  {
    id: 16,
    collection: 'ATELIER DE TEMPORADA',
    name: 'Arreglo Primaveral Jardín Vivo',
    badge: 'CUMPLEAÑOS',
    description:
      'Mezcla vibrante en paleta coral y amarillo con dalias de temporada y crisantemos botón.',
    price: 960,
    image_url: imagenInicio,
    category: 'Cumpleaños',
    tone: 'coral',
    stemGroup: '24',
    popularity: 9,
    is_available: true,
  },
  {
    id: 17,
    collection: 'COMPOSICIONES EN JARRÓN',
    name: 'Jarrón Lirios Dorados',
    badge: 'AGRADECIMIENTO',
    description:
      'Veinticuatro tallos de lirios asiáticos amarillos y solidago en cristal soplado.',
    price: 1120,
    image_url: jarronGirasolesSilvestres,
    category: 'Agradecimiento',
    tone: 'amarillo',
    stemGroup: '24',
    popularity: 8,
    is_available: true,
  },
  {
    id: 18,
    collection: 'GRAN PORTE',
    name: 'Ramo 50 Rosas Blush & Crema',
    badge: 'NUPCIAL',
    description:
      'Cincuenta tallos de rosa O’Hara rosada y blanca con perfume natural sutil.',
    price: 2100,
    image_url: sombrereraPeoniasSarah,
    category: 'Nupcial',
    tone: 'rosa',
    stemGroup: '50',
    popularity: 7,
    is_available: true,
  },
  {
    id: 19,
    collection: 'PETITE BOTÁNICO',
    name: 'Ramo Petite 12 Rosas Escarlata',
    badge: 'ANIVERSARIO',
    description:
      'Doce rosas rojas de invernadero con ruscus italiano y tarjeta caligráfica.',
    price: 480,
    image_url: bouquetRosasRedNaomi,
    category: 'Aniversario',
    tone: 'rojo',
    stemGroup: '12',
    popularity: 6,
    is_available: true,
  },
  {
    id: 20,
    collection: 'COLECCIÓN MAJESTUOSO',
    name: 'Ramo 100 Tallos Jardín Blanco',
    badge: 'NUPCIAL',
    description:
      'Cien tallos de rosas blancas, lisianthus y alcatraces de gala para recepciones.',
    price: 2350,
    image_url: ramoNupcialBianca,
    category: 'Nupcial',
    tone: 'blanco',
    stemGroup: '100',
    popularity: 5,
    is_available: true,
  },
  {
    id: 21,
    collection: 'ESTUDIO BOTÁNICO',
    name: 'Composición Tallos del Alba',
    badge: 'AGRADECIMIENTO',
    description:
      'Diseño asimétrico en tonos coral suave con claveles antiguos y eucalipto cinerea.',
    price: 790,
    image_url: preparandoArreglo,
    category: 'Agradecimiento',
    tone: 'coral',
    stemGroup: '12',
    popularity: 4,
    is_available: true,
  },
  {
    id: 22,
    collection: 'ATELIER DE TEMPORADA',
    name: 'Bouquet Mimosa & Fresias',
    badge: 'CUMPLEAÑOS',
    description:
      'Ramo luminoso de veinticuatro tallos amarillos con aroma cítrico y follaje fresco.',
    price: 920,
    image_url: jarronGirasolesSilvestres,
    category: 'Cumpleaños',
    tone: 'amarillo',
    stemGroup: '24',
    popularity: 3,
    is_available: true,
  },
  {
    id: 23,
    collection: 'SOMBRERERAS DE LUJO',
    name: 'Sombrerera Rosas & Peonías Blush',
    badge: 'ANIVERSARIO',
    description:
      'Arreglo en sombrerera de terciopelo crema con rosas rosadas y detalles en cera lacrada.',
    price: 1850,
    image_url: sombrereraRosasDoble,
    category: 'Aniversario',
    tone: 'rosa',
    stemGroup: 'jarron-sombrerera',
    popularity: 2,
    is_available: true,
  },
  {
    id: 24,
    collection: 'GRAN PORTE',
    name: 'Ramo 50 Rosas Coral Terracota',
    badge: 'CUMPLEAÑOS',
    description:
      'Cincuenta tallos en degradado coral y terracota con listón de algodón orgánico.',
    price: 1990,
    image_url: floresInicio,
    category: 'Cumpleaños',
    tone: 'coral',
    stemGroup: '50',
    popularity: 1,
    is_available: true,
  },
]

const carrito = useCarritoStore()

const filtros = reactive({
  minPrice: PRECIO_MIN_DEFAULT,
  maxPrice: PRECIO_MAX_DEFAULT,
  tones: [],
  stems: [],
  category: '',
  sortBy: 'populares',
})

const currentPage = ref(1)
const mobileFiltersOpen = ref(false)
const favoriteIds = ref(loadInitialFavorites())
const addedIds = ref({})
const addTimers = new Map()

const integerFormatter = new Intl.NumberFormat('es-MX', {
  maximumFractionDigits: 0,
})

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function loadInitialFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

watch(
  favoriteIds,
  (ids) => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // Ignora errores de almacenamiento en navegación privada
    }
  },
  { deep: true },
)

const activeFilterCount = computed(() => {
  let count = 0
  if (filtros.minPrice !== PRECIO_MIN_DEFAULT || filtros.maxPrice !== PRECIO_MAX_DEFAULT) {
    count += 1
  }
  count += filtros.tones.length
  count += filtros.stems.length
  if (filtros.category) {
    count += 1
  }
  return count
})

const formattedPriceRange = computed(() => {
  const minText = `$${integerFormatter.format(filtros.minPrice)}`
  const maxText =
    filtros.maxPrice >= PRECIO_MAX_LIMITE
      ? `$${integerFormatter.format(PRECIO_MAX_LIMITE)}+`
      : `$${integerFormatter.format(filtros.maxPrice)}`
  return `${minText} - ${maxText} MXN`
})

const trackStyle = computed(() => {
  const total = PRECIO_MAX_LIMITE - PRECIO_MIN_LIMITE
  const left = ((filtros.minPrice - PRECIO_MIN_LIMITE) / total) * 100
  const right = ((filtros.maxPrice - PRECIO_MIN_LIMITE) / total) * 100
  return {
    left: `${left}%`,
    width: `${Math.max(right - left, 0)}%`,
  }
})

const minThumbOnTop = computed(() => filtros.minPrice > PRECIO_MAX_LIMITE - 300)

const filteredProducts = computed(() => {
  const result = CATALOGO_FLORES.filter((product) => {
    const matchesMin = product.price >= filtros.minPrice
    const matchesMax =
      filtros.maxPrice >= PRECIO_MAX_LIMITE || product.price <= filtros.maxPrice
    const matchesTone = filtros.tones.length === 0 || filtros.tones.includes(product.tone)
    const matchesStem = filtros.stems.length === 0 || filtros.stems.includes(product.stemGroup)
    const matchesCategory = !filtros.category || product.category === filtros.category

    return matchesMin && matchesMax && matchesTone && matchesStem && matchesCategory
  })

  return [...result].sort((a, b) => {
    if (filtros.sortBy === 'precio-asc') {
      return a.price - b.price
    }
    if (filtros.sortBy === 'precio-desc') {
      return b.price - a.price
    }
    if (filtros.sortBy === 'nombre-asc') {
      return a.name.localeCompare(b.name, 'es')
    }
    return b.popularity - a.popularity
  })
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredProducts.value.length / ITEMS_PER_PAGE)),
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * ITEMS_PER_PAGE
  return filteredProducts.value.slice(start, start + ITEMS_PER_PAGE)
})

const pageTokens = computed(() => {
  if (totalPages.value <= 3) {
    return Array.from({ length: totalPages.value }, (_, index) => index + 1)
  }

  if (currentPage.value <= 2) {
    return [1, 2, 3, 'ellipsis-end']
  }

  if (currentPage.value >= totalPages.value - 1) {
    return ['ellipsis-start', totalPages.value - 2, totalPages.value - 1, totalPages.value]
  }

  return [
    'ellipsis-start',
    currentPage.value - 1,
    currentPage.value,
    currentPage.value + 1,
    'ellipsis-end',
  ]
})

watch(
  () => [
    filtros.minPrice,
    filtros.maxPrice,
    filtros.tones.join(','),
    filtros.stems.join(','),
    filtros.category,
    filtros.sortBy,
  ],
  () => {
    currentPage.value = 1
  },
)

function onMinPriceInput(event) {
  filtros.minPrice = Math.min(Number(event.target.value), filtros.maxPrice - PRECIO_STEP)
}

function onMaxPriceInput(event) {
  filtros.maxPrice = Math.max(Number(event.target.value), filtros.minPrice + PRECIO_STEP)
}

function formatProductPrice(price) {
  return `$${priceFormatter.format(price)}`
}

function toggleTone(toneId) {
  const index = filtros.tones.indexOf(toneId)
  if (index === -1) {
    filtros.tones.push(toneId)
  } else {
    filtros.tones.splice(index, 1)
  }
}

function toggleStem(stemId) {
  const index = filtros.stems.indexOf(stemId)
  if (index === -1) {
    filtros.stems.push(stemId)
  } else {
    filtros.stems.splice(index, 1)
  }
}

function selectCategory(category) {
  filtros.category = filtros.category === category ? '' : category
}

function resetFilters() {
  filtros.minPrice = PRECIO_MIN_DEFAULT
  filtros.maxPrice = PRECIO_MAX_DEFAULT
  filtros.tones = []
  filtros.stems = []
  filtros.category = ''
  currentPage.value = 1
}

function applyFilters() {
  currentPage.value = 1
  mobileFiltersOpen.value = false
}

function toggleFavorite(productId) {
  const index = favoriteIds.value.indexOf(productId)
  if (index === -1) {
    favoriteIds.value.push(productId)
  } else {
    favoriteIds.value.splice(index, 1)
  }
}

function addToCart(product) {
  carrito.agregar(
    {
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
    },
    1,
  )

  addedIds.value[product.id] = true
  if (addTimers.has(product.id)) {
    clearTimeout(addTimers.get(product.id))
  }
  const timerId = setTimeout(() => {
    delete addedIds.value[product.id]
    addTimers.delete(product.id)
  }, 1600)
  addTimers.set(product.id, timerId)
}

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value && page !== currentPage.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onBeforeUnmount(() => {
  addTimers.forEach((timerId) => clearTimeout(timerId))
  addTimers.clear()
})
</script>

<template>
  <div class="catalog-page">
    <div class="catalog-container">
      <!-- 1. ENCABEZADO DEL CATÁLOGO -->
      <header class="catalog-header">
        <div class="catalog-header-intro">
          <div class="catalog-title-row">
            <h1 class="catalog-title">Catálogo de Flores</h1>
            <span class="atelier-tag">ATELIER 2026</span>
          </div>
          <p class="catalog-subtitle">
            Selección botánica curada a diario con floristería artesanal, flores de corte fresco y
            composiciones de diseño contemporáneo.
          </p>
        </div>

        <div class="catalog-toolbar">
          <button type="button" class="mobile-filter-btn" @click="mobileFiltersOpen = true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path stroke-linecap="round" d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            <span>Filtros</span>
            <span v-if="activeFilterCount > 0" class="filter-badge">{{ activeFilterCount }}</span>
          </button>

          <div class="sort-summary-bar">
            <label class="sort-control">
              <span class="sort-label">MOSTRAR:</span>
              <span class="select-wrap">
                <select v-model="filtros.sortBy" class="sort-select" aria-label="Ordenar catálogo">
                  <option v-for="option in OPCIONES_ORDEN" :key="option.value" :value="option.value">
                    {{ option.label }}
                  </option>
                </select>
                <svg
                  class="select-chevron"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4 6 4 4 4-4" />
                </svg>
              </span>
            </label>

            <span class="toolbar-divider" aria-hidden="true">|</span>

            <span class="varieties-count">
              {{ filteredProducts.length }}
              {{ filteredProducts.length === 1 ? 'Variedad' : 'Variedades' }}
            </span>
          </div>
        </div>
      </header>

      <!-- 2. BARRA LATERAL DE FILTROS + GRILLA DE PRODUCTOS -->
      <div class="catalog-layout">
        <div
          v-if="mobileFiltersOpen"
          class="drawer-backdrop"
          aria-hidden="true"
          @click="mobileFiltersOpen = false"
        ></div>

        <aside
          class="filters-sidebar"
          :class="{ 'is-open': mobileFiltersOpen }"
          aria-label="Filtros del catálogo"
        >
          <div class="filters-top-bar">
            <div class="filters-heading">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path stroke-linecap="round" d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" />
                <circle cx="16" cy="7" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="17" r="2" />
              </svg>
              <h2>Filtros</h2>
            </div>

            <div class="filters-top-actions">
              <button type="button" class="clear-btn" @click="resetFilters">LIMPIAR</button>
              <button
                type="button"
                class="close-drawer-btn"
                aria-label="Cerrar filtros"
                @click="mobileFiltersOpen = false"
              >
                ✕
              </button>
            </div>
          </div>

          <section class="filter-group">
            <div class="price-header">
              <h3 class="filter-label">RANGO DE PRECIO</h3>
              <span class="price-value">{{ formattedPriceRange }}</span>
            </div>

            <div class="range-slider">
              <div class="range-track-bg"></div>
              <div class="range-track-fill" :style="trackStyle"></div>
              <input
                type="range"
                :min="PRECIO_MIN_LIMITE"
                :max="PRECIO_MAX_LIMITE"
                :step="PRECIO_STEP"
                :value="filtros.minPrice"
                class="range-input"
                :class="{ 'is-front': minThumbOnTop }"
                aria-label="Precio mínimo"
                @input="onMinPriceInput"
              />
              <input
                type="range"
                :min="PRECIO_MIN_LIMITE"
                :max="PRECIO_MAX_LIMITE"
                :step="PRECIO_STEP"
                :value="filtros.maxPrice"
                class="range-input"
                aria-label="Precio máximo"
                @input="onMaxPriceInput"
              />
            </div>

            <div class="price-bounds">
              <span>${{ integerFormatter.format(PRECIO_MIN_LIMITE) }} MXN</span>
              <span>${{ integerFormatter.format(PRECIO_MAX_LIMITE) }}+ MXN</span>
            </div>
          </section>

          <section class="filter-group">
            <h3 class="filter-label">TONALIDAD BOTÁNICA</h3>
            <div class="tones-list">
              <button
                v-for="tone in TONALIDADES_BOTANICAS"
                :key="tone.id"
                type="button"
                class="tone-btn"
                :class="{ 'is-selected': filtros.tones.includes(tone.id) }"
                :aria-pressed="filtros.tones.includes(tone.id)"
                @click="toggleTone(tone.id)"
              >
                <span
                  class="tone-dot"
                  :class="{ 'has-border': tone.hasBorder }"
                  :style="{ backgroundColor: tone.colorVar }"
                ></span>
                <span class="tone-name">{{ tone.label }}</span>
              </button>
            </div>
          </section>

          <section class="filter-group">
            <h3 class="filter-label">CANTIDAD DE FLORES</h3>
            <ul class="stems-list">
              <li v-for="stem in CANTIDADES_FLORES" :key="stem.id">
                <label class="stem-check">
                  <input
                    type="checkbox"
                    class="stem-checkbox-native"
                    :checked="filtros.stems.includes(stem.id)"
                    @change="toggleStem(stem.id)"
                  />
                  <span class="stem-box" aria-hidden="true">
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m2.5 6.2 2.3 2.3 4.7-5" />
                    </svg>
                  </span>
                  <span class="stem-label">{{ stem.label }}</span>
                </label>
              </li>
            </ul>
          </section>

          <section class="filter-group">
            <h3 class="filter-label">CATEGORÍAS</h3>
            <ul class="categories-list">
              <li v-for="category in CATEGORIAS_CATALOGO" :key="category">
                <button
                  type="button"
                  class="category-btn"
                  :class="{ 'is-selected': filtros.category === category }"
                  :aria-pressed="filtros.category === category"
                  @click="selectCategory(category)"
                >
                  <span>{{ category }}</span>
                </button>
              </li>
            </ul>
          </section>

          <button type="button" class="apply-filters-btn" @click="applyFilters">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 5h18l-7 8.5V19l-4 2v-7.5L3 5Z"
              />
            </svg>
            <span>FILTRAR PRODUCTOS</span>
          </button>

          <aside class="harvest-note">
            <div class="harvest-title-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
                />
              </svg>
              <h4>Cosecha Matutina</h4>
            </div>
            <p>
              Nuestros tallos provienen de invernaderos de exportación controlados, hidratados en agua
              viva con nutrientes orgánicos antes de cada entrega.
            </p>
          </aside>
        </aside>

        <div class="catalog-results">
          <div v-if="paginatedProducts.length > 0" class="products-grid">
            <article v-for="product in paginatedProducts" :key="product.id" class="product-card">
              <div class="card-media">
                <RouterLink :to="`/flores/${product.id}`" class="media-link" :aria-label="product.name">
                  <img :src="product.image_url" :alt="product.name" loading="lazy" />
                </RouterLink>

                <span class="card-badge">{{ product.badge }}</span>

                <button
                  type="button"
                  class="fav-btn"
                  :class="{ 'is-fav': favoriteIds.includes(product.id) }"
                  :aria-pressed="favoriteIds.includes(product.id)"
                  :aria-label="
                    favoriteIds.includes(product.id)
                      ? `Quitar ${product.name} de favoritos`
                      : `Agregar ${product.name} a favoritos`
                  "
                  @click="toggleFavorite(product.id)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    :fill="favoriteIds.includes(product.id) ? 'currentColor' : 'none'"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                    />
                  </svg>
                </button>
              </div>

              <div class="card-body">
                <span class="collection-label">{{ product.collection }}</span>

                <h3 class="product-name">
                  <RouterLink :to="`/flores/${product.id}`">{{ product.name }}</RouterLink>
                </h3>

                <p class="product-description">{{ product.description }}</p>

                <div class="card-footer">
                  <div class="price-block">
                    <span class="price-caption">Precio</span>
                    <span class="price-amount">
                      {{ formatProductPrice(product.price) }}
                      <span class="price-currency">MXN</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    class="add-btn"
                    :class="{ 'is-added': Boolean(addedIds[product.id]) }"
                    :disabled="!product.is_available"
                    @click="addToCart(product)"
                  >
                    <svg
                      v-if="addedIds[product.id]"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 10.5 3.5 3.5 7.5-8" />
                    </svg>
                    <svg
                      v-else
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      aria-hidden="true"
                    >
                      <path d="M6 7h12l-1 12H7L6 7Z" />
                      <path d="M9 7V5a3 3 0 1 1 6 0v2" />
                    </svg>
                    <span>{{ addedIds[product.id] ? 'AÑADIDO' : 'AÑADIR' }}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div v-else class="empty-state">
            <h3>Sin arreglos disponibles con estos filtros</h3>
            <p>
              Ajusta el rango de precio, tonalidad o categoría para descubrir otras composiciones
              disponibles en el atelier.
            </p>
            <button type="button" class="reset-empty-btn" @click="resetFilters">
              LIMPIAR FILTROS
            </button>
          </div>
        </div>
      </div>

      <!-- 3. BANNER DE ATENCIÓN PERSONALIZADA Y PAGINACIÓN -->
      <div class="catalog-footer-sections">
        <section class="concierge-banner" aria-label="Atención personalizada">
          <div class="concierge-copy">
            <span class="concierge-eyebrow">ATENCIÓN PERSONALIZADA</span>
            <h2 class="concierge-title">¿Deseas una composición a la medida?</h2>
            <p class="concierge-text">
              Nuestros floristas diseñan arreglos exclusivos para bodas, homenajes o recepciones
              corporativas. Platícanos tu paleta botánica preferida.
            </p>
          </div>

          <div class="concierge-actions">
            <a
              href="https://wa.me/528717204400?text=Hola%2C%20deseo%20una%20composici%C3%B3n%20floral%20a%20la%20medida"
              target="_blank"
              rel="noopener noreferrer"
              class="concierge-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9A1.5 1.5 0 0 1 18.5 16H9l-5 4V5.5Z"
                />
                <path stroke-linecap="round" d="M8 9h8M8 12h5" />
              </svg>
              <span>WHATSAPP CONCIERGE</span>
            </a>

            <RouterLink to="/nosotros" class="concierge-btn">VISITAR ATELIER</RouterLink>
          </div>
        </section>

        <nav v-if="filteredProducts.length > 0" class="pagination-bar" aria-label="Paginación del catálogo">
          <p class="pagination-summary">
            PÁGINA {{ currentPage }} DE {{ totalPages }} • MOSTRANDO {{ paginatedProducts.length }} DE
            {{ filteredProducts.length }} ARREGLOS
          </p>

          <div class="pagination-controls">
            <button
              type="button"
              class="nav-step-btn"
              :disabled="currentPage <= 1"
              @click="goToPage(currentPage - 1)"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m10 4-4 4 4 4" />
              </svg>
              <span>ANTERIOR</span>
            </button>

            <div class="page-numbers">
              <template v-for="token in pageTokens" :key="token">
                <span v-if="typeof token === 'string'" class="page-ellipsis" aria-hidden="true">
                  ...
                </span>
                <button
                  v-else
                  type="button"
                  class="page-num-btn"
                  :class="{ 'is-active': token === currentPage }"
                  :aria-current="token === currentPage ? 'page' : undefined"
                  @click="goToPage(token)"
                >
                  {{ token }}
                </button>
              </template>
            </div>

            <button
              type="button"
              class="nav-step-btn"
              :disabled="currentPage >= totalPages"
              @click="goToPage(currentPage + 1)"
            >
              <span>SIGUIENTE</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m6 4 4 4-4 4" />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #fbfaf7;
  --z-bg-card: #faf8f4;
  --z-bg-white: #ffffff;
  --z-bg-pill: rgba(255, 255, 255, 0.92);
  --z-bg-subtle: #f1eee7;

  --z-border: #ece7df;
  --z-border-strong: #ded8ce;

  --z-text-primary: #1f2421;
  --z-text-secondary: #5a605c;
  --z-text-muted: #8a8f8b;

  --z-accent-forest: #182c22;
  --z-accent-forest-hover: #244032;
  --z-accent-gold: #b5895a;
  --z-accent-check: #2563eb;
  --z-accent-heart: #b83b48;

  --z-swatch-blanco: #ffffff;
  --z-swatch-rosa: #eac2c5;
  --z-swatch-rojo: #9e1b2b;
  --z-swatch-amarillo: #d99b26;
  --z-swatch-coral: #b96548;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 18px rgba(24, 44, 34, 0.04);
  --z-shadow-card-hover: 0 12px 28px rgba(24, 44, 34, 0.09);
  --z-shadow-float: 0 2px 8px rgba(24, 44, 34, 0.12);

  --z-transition: 0.22s ease;
}

.catalog-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 1.75rem 1rem 3.5rem;
}

.catalog-container {
  max-width: 1220px;
  margin: 0 auto;
}

/* Encabezado */
.catalog-header {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 1.75rem;
}

.catalog-header-intro {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  max-width: 560px;
}

.catalog-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem;
}

.catalog-title {
  font-family: var(--z-font-sans);
  font-size: 1.15rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--z-text-primary);
  margin: 0;
}

.atelier-tag {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.catalog-subtitle {
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
  margin: 0;
}

.catalog-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--z-border);
}

.mobile-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 0.85rem;
  border: 1px solid var(--z-border-strong);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-white);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--z-transition), border-color var(--z-transition);
}

.mobile-filter-btn:hover {
  background-color: var(--z-bg-surface);
  border-color: var(--z-accent-forest);
}

.mobile-filter-btn svg {
  width: 15px;
  height: 15px;
}

.filter-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-white);
  font-size: 0.65rem;
  font-weight: 700;
}

.sort-summary-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: auto;
  font-size: 0.76rem;
  color: var(--z-text-secondary);
}

.sort-control {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.sort-label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sort-select {
  appearance: none;
  background: transparent;
  border: none;
  padding: 0.2rem 1.4rem 0.2rem 0.2rem;
  font-family: var(--z-font-sans);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--z-text-primary);
  cursor: pointer;
}

.sort-select:focus-visible {
  outline: 2px solid var(--z-accent-forest);
  outline-offset: 2px;
  border-radius: 4px;
}

.select-chevron {
  position: absolute;
  right: 0.15rem;
  width: 13px;
  height: 13px;
  color: var(--z-text-secondary);
  pointer-events: none;
}

.toolbar-divider {
  color: var(--z-border-strong);
  user-select: none;
}

.varieties-count {
  font-size: 0.76rem;
  font-weight: 500;
  color: var(--z-text-secondary);
  white-space: nowrap;
}

/* Layout principal */
.catalog-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

.catalog-results {
  min-width: 0;
}

/* Sidebar de filtros (drawer en móvil) */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background-color: rgba(24, 44, 34, 0.42);
}

.filters-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 130;
  width: min(310px, 88vw);
  padding: 1.35rem 1.25rem 2rem;
  background-color: var(--z-bg-page);
  overflow-y: auto;
  transform: translateX(-105%);
  transition: transform 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.filters-sidebar.is-open {
  transform: translateX(0);
}

.filters-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.filters-heading {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--z-text-primary);
}

.filters-heading svg {
  width: 17px;
  height: 17px;
}

.filters-heading h2 {
  font-family: var(--z-font-sans);
  font-size: 0.92rem;
  font-weight: 500;
  margin: 0;
}

.filters-top-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.clear-btn {
  border: none;
  background: transparent;
  padding: 0.15rem 0;
  font-family: var(--z-font-sans);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-decoration: underline;
  text-underline-offset: 3px;
  color: var(--z-text-secondary);
  cursor: pointer;
}

.clear-btn:hover {
  color: var(--z-text-primary);
}

.close-drawer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--z-border-strong);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-white);
  color: var(--z-text-primary);
  font-size: 0.8rem;
  cursor: pointer;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.filter-label {
  font-family: var(--z-font-sans);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
  margin: 0;
}

.price-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.price-value {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--z-text-primary);
  text-align: right;
  line-height: 1.35;
}

.range-slider {
  position: relative;
  height: 22px;
  display: flex;
  align-items: center;
}

.range-track-bg {
  position: absolute;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-border-strong);
}

.range-track-fill {
  position: absolute;
  height: 3px;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-accent-forest);
}

.range-input {
  position: absolute;
  left: 0;
  width: 100%;
  margin: 0;
  background: transparent;
  pointer-events: none;
  appearance: none;
  -webkit-appearance: none;
  height: 22px;
  z-index: 2;
}

.range-input.is-front {
  z-index: 3;
}

.range-input::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  pointer-events: auto;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background-color: var(--z-bg-white);
  border: 2px solid var(--z-accent-forest);
  box-shadow: 0 1px 4px rgba(24, 44, 34, 0.22);
  cursor: pointer;
}

.range-input::-moz-range-thumb {
  pointer-events: auto;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background-color: var(--z-bg-white);
  border: 2px solid var(--z-accent-forest);
  box-shadow: 0 1px 4px rgba(24, 44, 34, 0.22);
  cursor: pointer;
}

.price-bounds {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.tones-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem 0.75rem;
}

.tone-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.4rem 0.2rem 0.2rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-pill);
  background: transparent;
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.76rem;
  cursor: pointer;
  transition: background-color var(--z-transition), border-color var(--z-transition),
    color var(--z-transition);
}

.tone-btn:hover {
  color: var(--z-text-primary);
}

.tone-btn.is-selected {
  background-color: var(--z-bg-white);
  border-color: var(--z-accent-forest);
  color: var(--z-text-primary);
  font-weight: 600;
}

.tone-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  flex-shrink: 0;
}

.tone-dot.has-border {
  border: 1px solid var(--z-border-strong);
}

.stems-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.stem-check {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  cursor: pointer;
  font-size: 0.77rem;
  line-height: 1.38;
  color: var(--z-text-secondary);
}

.stem-checkbox-native {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.stem-box {
  width: 14px;
  height: 14px;
  margin-top: 2px;
  border-radius: 3px;
  border: 1px solid var(--z-border-strong);
  background-color: var(--z-bg-white);
  color: var(--z-bg-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color var(--z-transition), border-color var(--z-transition);
}

.stem-box svg {
  width: 10px;
  height: 10px;
  opacity: 0;
}

.stem-checkbox-native:checked + .stem-box {
  background-color: var(--z-accent-check);
  border-color: var(--z-accent-check);
}

.stem-checkbox-native:checked + .stem-box svg {
  opacity: 1;
}

.stem-checkbox-native:checked ~ .stem-label {
  color: var(--z-text-primary);
  font-weight: 500;
}

.stem-checkbox-native:focus-visible + .stem-box {
  outline: 2px solid var(--z-accent-forest);
  outline-offset: 2px;
}

.categories-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.category-btn {
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  padding: 0.22rem 0;
  font-family: var(--z-font-sans);
  font-size: 0.78rem;
  color: var(--z-text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: color var(--z-transition), transform var(--z-transition);
}

.category-btn:hover {
  color: var(--z-text-primary);
}

.category-btn.is-selected {
  color: var(--z-accent-forest);
  font-weight: 700;
}

.category-btn.is-selected::after {
  content: '•';
  font-size: 0.9rem;
}

.apply-filters-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.68rem 1rem;
  border: 1px solid var(--z-border-strong);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-surface);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), border-color var(--z-transition);
}

.apply-filters-btn:hover {
  background-color: var(--z-bg-white);
  border-color: var(--z-accent-forest);
}

.apply-filters-btn svg {
  width: 14px;
  height: 14px;
}

.harvest-note {
  padding-top: 1.1rem;
  border-top: 1px solid var(--z-border);
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.harvest-title-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--z-text-primary);
}

.harvest-title-row svg {
  width: 15px;
  height: 15px;
  color: var(--z-accent-forest);
  flex-shrink: 0;
}

.harvest-title-row h4 {
  font-family: var(--z-font-sans);
  font-size: 0.8rem;
  font-weight: 500;
  margin: 0;
}

.harvest-note p {
  font-size: 0.72rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
  margin: 0;
}

/* Grilla y tarjetas de producto */
.products-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  overflow: hidden;
  box-shadow: var(--z-shadow-card);
  transition: transform var(--z-transition), box-shadow var(--z-transition),
    border-color var(--z-transition);
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--z-shadow-card-hover);
  border-color: var(--z-border-strong);
}

.card-media {
  position: relative;
  aspect-ratio: 1 / 1.04;
  overflow: hidden;
  background-color: var(--z-bg-subtle);
}

.media-link {
  display: block;
  width: 100%;
  height: 100%;
}

.media-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.product-card:hover .media-link img {
  transform: scale(1.03);
}

.card-badge {
  position: absolute;
  top: 0.7rem;
  left: 0.7rem;
  padding: 0.28rem 0.6rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
  pointer-events: none;
}

.fav-btn {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background-color: var(--z-bg-pill);
  color: var(--z-text-secondary);
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 6px;
  box-shadow: var(--z-shadow-float);
  transition: transform var(--z-transition), color var(--z-transition),
    background-color var(--z-transition);
}

.fav-btn:hover {
  transform: scale(1.08);
  background-color: var(--z-bg-white);
  color: var(--z-accent-heart);
}

.fav-btn.is-fav {
  color: var(--z-accent-heart);
  background-color: var(--z-bg-white);
}

.fav-btn svg {
  width: 100%;
  height: 100%;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0.95rem 1rem 1.05rem;
}

.collection-label {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
  margin-bottom: 0.25rem;
}

.product-name {
  margin: 0 0 0.35rem;
  font-family: var(--z-font-sans);
  font-size: 0.92rem;
  font-weight: 500;
  line-height: 1.3;
}

.product-name a {
  color: var(--z-text-primary);
  text-decoration: none;
}

.product-name a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.product-description {
  margin: 0 0 0.95rem;
  font-size: 0.76rem;
  line-height: 1.48;
  color: var(--z-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

.price-block {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.price-caption {
  font-size: 0.68rem;
  color: var(--z-text-muted);
}

.price-amount {
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--z-text-primary);
}

.price-currency {
  font-weight: 500;
  font-size: 0.76rem;
}

.add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.72rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background: transparent;
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--z-transition), border-color var(--z-transition),
    color var(--z-transition);
}

.add-btn:hover:not(:disabled) {
  background-color: var(--z-bg-white);
  border-color: var(--z-border-strong);
}

.add-btn.is-added {
  background-color: var(--z-accent-forest);
  border-color: var(--z-accent-forest);
  color: var(--z-bg-white);
}

.add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.add-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

/* Estado vacío */
.empty-state {
  padding: 3rem 1.5rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-surface);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.empty-state h3 {
  font-family: var(--z-font-serif);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--z-text-primary);
  margin: 0;
}

.empty-state p {
  max-width: 420px;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
  margin: 0;
}

.reset-empty-btn {
  margin-top: 0.5rem;
  padding: 0.7rem 1.35rem;
  border: 1px solid var(--z-accent-forest);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-white);
  font-family: var(--z-font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: background-color var(--z-transition);
}

.reset-empty-btn:hover {
  background-color: var(--z-accent-forest-hover);
}

/* Banner de atención personalizada */
.catalog-footer-sections {
  margin-top: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.concierge-banner {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.65rem 1.35rem;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
}

.concierge-copy {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  max-width: 540px;
}

.concierge-eyebrow {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--z-text-primary);
}

.concierge-title {
  font-family: var(--z-font-sans);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.35;
  color: var(--z-text-primary);
  margin: 0;
}

.concierge-text {
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
  margin: 0;
}

.concierge-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.concierge-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.75rem 1.2rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-white);
  color: var(--z-text-primary);
  text-decoration: none;
  font-family: var(--z-font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: border-color var(--z-transition), background-color var(--z-transition),
    transform var(--z-transition);
}

.concierge-btn:hover {
  border-color: var(--z-accent-forest);
  background-color: var(--z-bg-card);
  transform: translateY(-1px);
}

.concierge-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

/* Paginación */
.pagination-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding-top: 0.75rem;
}

.pagination-summary {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
  text-align: center;
}

.pagination-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-surface);
}

.nav-step-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.38rem 0.5rem;
  border: none;
  border-radius: var(--z-radius-sm);
  background: transparent;
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color var(--z-transition), background-color var(--z-transition);
}

.nav-step-btn:hover:not(:disabled) {
  background-color: var(--z-bg-white);
}

.nav-step-btn:disabled {
  color: var(--z-text-muted);
  opacity: 0.6;
  cursor: not-allowed;
}

.nav-step-btn svg {
  width: 12px;
  height: 12px;
}

.page-numbers {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
}

.page-num-btn {
  min-width: 28px;
  height: 28px;
  padding: 0 0.45rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background: transparent;
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--z-transition), color var(--z-transition),
    border-color var(--z-transition);
}

.page-num-btn:hover:not(.is-active) {
  color: var(--z-text-primary);
  background-color: var(--z-bg-white);
}

.page-num-btn.is-active {
  background-color: var(--z-bg-white);
  border-color: var(--z-border);
  color: var(--z-text-primary);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(24, 44, 34, 0.06);
}

.page-ellipsis {
  padding: 0 0.35rem;
  font-size: 0.75rem;
  color: var(--z-text-muted);
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .catalog-page {
    padding: 2.25rem 1.5rem 4rem;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.35rem;
  }

  .concierge-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }
}

@media (min-width: 768px) {
  .catalog-header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 2.25rem;
  }

  .catalog-toolbar {
    flex-shrink: 0;
    padding-bottom: 0.55rem;
  }

  .concierge-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2.1rem 2.25rem;
  }

  .concierge-actions {
    flex-shrink: 0;
  }

  .pagination-bar {
    flex-direction: row;
    justify-content: space-between;
  }

  .pagination-summary {
    text-align: left;
  }
}

@media (min-width: 1024px) {
  .catalog-page {
    padding: 2.5rem 2rem 4.5rem;
  }

  .mobile-filter-btn,
  .drawer-backdrop,
  .close-drawer-btn {
    display: none;
  }

  .catalog-toolbar {
    justify-content: flex-end;
  }

  .catalog-layout {
    grid-template-columns: 236px 1fr;
    gap: 2.25rem;
  }

  .filters-sidebar {
    position: static;
    width: 100%;
    padding: 0;
    background-color: transparent;
    overflow: visible;
    transform: none;
    z-index: auto;
  }

  .products-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.35rem;
  }

  .catalog-footer-sections {
    margin-top: 3rem;
  }
}
</style>
