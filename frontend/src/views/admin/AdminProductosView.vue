<script setup>
// Inventario floral (RF-ADMIN-03 a 07 y 12), frames "Inventario Floral" y el formulario de flor
import { computed, onMounted, reactive, ref } from 'vue'
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  actualizarDisponibilidad,
} from '@/services/productosService'
import { obtenerCategorias } from '@/services/categoriasService'

const filtros = reactive({ busqueda: '', categoria: '', disponibilidad: '' })

const productos = ref([])
const categorias = ref([])
const cargando = ref(true)
const error = ref('')
const aviso = ref('')

const mostrarFormulario = ref(false)
const guardando = ref(false)
const vacio = () => ({
  id: null,
  name: '',
  stock: 0,
  is_active: true,
  price: 0,
  description: '',
  image_url: '',
  categoryId: '',
})
const producto = reactive(vacio())

const nombreCategoria = (id) => categorias.value.find((c) => c.id === id)?.name ?? '—'

// Disponible = activo y con existencias; Agotado = activo sin stock; Eliminado = soft delete.
function estadoDe(p) {
  if (!p.is_active) return 'eliminado'
  return p.stock > 0 ? 'disponible' : 'agotado'
}
const etiquetas = { disponible: 'Disponible', agotado: 'Agotado', eliminado: 'Eliminado' }

const productosFiltrados = computed(() => {
  const texto = filtros.busqueda.trim().toLowerCase()
  return productos.value.filter(
    (p) =>
      (!texto || p.name.toLowerCase().includes(texto)) &&
      (!filtros.categoria || p.categoryId === Number(filtros.categoria)) &&
      (!filtros.disponibilidad || estadoDe(p) === filtros.disponibilidad),
  )
})

async function cargar() {
  cargando.value = true
  error.value = ''
  try {
    const [lista, cats] = await Promise.all([
      obtenerProductos({ includeInactive: true }),
      obtenerCategorias(),
    ])
    productos.value = lista
    categorias.value = Array.isArray(cats) ? cats : []
  } catch (err) {
    error.value = err.message || 'No se pudo cargar el inventario.'
  } finally {
    cargando.value = false
  }
}

function nuevo() {
  Object.assign(producto, vacio())
  mostrarFormulario.value = true
}

function editar(p) {
  Object.assign(producto, {
    id: p.id,
    name: p.name,
    stock: p.stock,
    is_active: p.is_active,
    price: p.price,
    description: p.description ?? '',
    image_url: p.image_url ?? '',
    categoryId: p.categoryId,
  })
  mostrarFormulario.value = true
}

function mostrarAviso(texto) {
  aviso.value = texto
  setTimeout(() => (aviso.value = ''), 3000)
}

async function guardar() {
  guardando.value = true
  error.value = ''
  try {
    if (producto.id) {
      await actualizarProducto(producto.id, producto)
      mostrarAviso('Producto actualizado.')
    } else {
      await crearProducto(producto)
      mostrarAviso('Producto creado.')
    }
    mostrarFormulario.value = false
    await cargar()
  } catch (err) {
    error.value = err.message || 'No se pudo guardar el producto.'
  } finally {
    guardando.value = false
  }
}

async function eliminar(p) {
  if (!confirm(`¿Eliminar "${p.name}"? Dejará de mostrarse a los clientes.`)) return
  try {
    await eliminarProducto(p.id)
    mostrarAviso('Producto eliminado (puedes restaurarlo).')
    await cargar()
  } catch (err) {
    error.value = err.message || 'No se pudo eliminar el producto.'
  }
}

async function restaurar(p) {
  try {
    await actualizarDisponibilidad(p.id, { is_active: true })
    mostrarAviso('Producto restaurado.')
    await cargar()
  } catch (err) {
    error.value = err.message || 'No se pudo restaurar el producto.'
  }
}

onMounted(cargar)
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <h1>Inventario floral</h1>
      <button type="button" class="boton" @click="nuevo">Agregar flor</button>
    </header>

    <div class="filtros">
      <input v-model="filtros.busqueda" class="buscador" placeholder="Buscar por nombre..." />
      <select v-model="filtros.categoria">
        <option value="">Todas las categorías</option>
        <option v-for="c in categorias" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
      <select v-model="filtros.disponibilidad">
        <option value="">Cualquier disponibilidad</option>
        <option value="disponible">Disponible</option>
        <option value="agotado">Agotado</option>
        <option value="eliminado">Eliminado</option>
      </select>
    </div>

    <p v-if="aviso" class="aviso" role="status">{{ aviso }}</p>
    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>

    <form v-if="mostrarFormulario" class="formulario tarjeta" @submit.prevent="guardar">
      <h2>{{ producto.id ? 'Editar flor' : 'Nueva flor' }}</h2>
      <div class="fila">
        <label class="campo"
          >Nombre del arreglo
          <input
            v-model="producto.name"
            placeholder="Ej. Rosas rojas, Tulipanes..."
            maxlength="100"
            required
        /></label>
        <label class="campo"
          >Cantidad disponible
          <input v-model.number="producto.stock" type="number" min="0" step="1" required
        /></label>
      </div>
      <div class="fila">
        <label class="campo">
          Estado
          <select v-model="producto.is_active">
            <option :value="true">Activo (visible en catálogo)</option>
            <option :value="false">Eliminado (oculto)</option>
          </select>
        </label>
        <label class="campo"
          >Precio (MXN)
          <input v-model.number="producto.price" type="number" min="0" step="0.01" required
        /></label>
      </div>
      <label class="campo">
        Categoría
        <select v-model="producto.categoryId" required>
          <option value="" disabled>Elige una</option>
          <option v-for="c in categorias" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
      </label>
      <label class="campo">
        URL de la imagen (opcional)
        <input v-model="producto.image_url" type="url" maxlength="255" placeholder="https://..." />
      </label>
      <label class="campo">
        Descripción
        <textarea
          v-model="producto.description"
          rows="3"
          placeholder="Describe el arreglo floral, follajes, presentación..."
        ></textarea>
      </label>
      <div class="fila-entre">
        <button type="button" class="boton-secundario" @click="mostrarFormulario = false">
          Cancelar
        </button>
        <button type="submit" class="boton" :disabled="guardando">
          {{ guardando ? 'Guardando…' : 'Guardar' }}
        </button>
      </div>
    </form>

    <div class="tabla-scroll">
      <table class="tabla">
        <thead>
          <tr>
            <th>Flor</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Disponibilidad</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="cargando">
            <td colspan="6" class="pendiente">Cargando inventario…</td>
          </tr>
          <template v-else>
            <tr v-for="p in productosFiltrados" :key="p.id">
              <td>{{ p.name }}</td>
              <td>{{ nombreCategoria(p.categoryId) }}</td>
              <td>${{ p.price.toFixed(2) }} MXN</td>
              <td>{{ p.stock }}</td>
              <td>
                <span class="estado" :class="`estado-${estadoDe(p)}`">{{
                  etiquetas[estadoDe(p)]
                }}</span>
              </td>
              <td class="acciones">
                <button type="button" class="boton-secundario" @click="editar(p)">Editar</button>
                <button
                  v-if="p.is_active"
                  type="button"
                  class="boton-secundario"
                  @click="eliminar(p)"
                >
                  Eliminar
                </button>
                <button v-else type="button" class="boton-secundario" @click="restaurar(p)">
                  Restaurar
                </button>
              </td>
            </tr>
            <tr v-if="!productosFiltrados.length">
              <td colspan="6" class="pendiente">No hay flores con estos filtros</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
