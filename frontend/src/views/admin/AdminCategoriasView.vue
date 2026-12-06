<script setup>
// Categorías (RF-ADMIN-13): alta, edición y baja, frames "categorias" y el modal "Añadir Nueva Categoría"
// En la base de datos una categoría solo tiene nombre y descripción; el estado de campaña
// y las variedades del prototipo quedaron fuera del MVP (ver README, Unidad 3).
import { computed, onMounted, reactive, ref } from 'vue'
import {
  obtenerCategorias,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
} from '@/services/categoriasService'

const busqueda = ref('')
const categorias = ref([])
const cargando = ref(true)
const error = ref('')

const mostrarModal = ref(false)
const guardando = ref(false)
const errorModal = ref('')
const categoria = reactive({ id: null, name: '', description: '' })

const categoriasFiltradas = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  if (!texto) return categorias.value
  return categorias.value.filter(
    (c) =>
      c.name.toLowerCase().includes(texto) || (c.description ?? '').toLowerCase().includes(texto),
  )
})

async function cargar() {
  cargando.value = true
  error.value = ''
  try {
    const lista = await obtenerCategorias()
    categorias.value = Array.isArray(lista) ? lista : []
  } catch (err) {
    error.value = err.message || 'No se pudieron cargar las categorías.'
  } finally {
    cargando.value = false
  }
}

function nueva() {
  Object.assign(categoria, { id: null, name: '', description: '' })
  errorModal.value = ''
  mostrarModal.value = true
}

function editar(c) {
  Object.assign(categoria, { id: c.id, name: c.name, description: c.description ?? '' })
  errorModal.value = ''
  mostrarModal.value = true
}

async function guardar() {
  guardando.value = true
  errorModal.value = ''
  try {
    if (categoria.id) {
      await actualizarCategoria(categoria.id, categoria)
    } else {
      await crearCategoria(categoria)
    }
    mostrarModal.value = false
    await cargar()
  } catch (err) {
    errorModal.value =
      err.status === 409
        ? 'Ya existe una categoría con ese nombre.'
        : err.message || 'No se pudo guardar la categoría.'
  } finally {
    guardando.value = false
  }
}

async function eliminar(c) {
  if (!confirm(`¿Eliminar la categoría "${c.name}"?`)) return
  error.value = ''
  try {
    await eliminarCategoria(c.id)
    await cargar()
  } catch (err) {
    // El back responde 409 si la categoría tiene productos asignados.
    error.value =
      err.status === 409
        ? `No se puede eliminar "${c.name}" porque tiene productos asignados.`
        : err.message || 'No se pudo eliminar la categoría.'
  }
}

onMounted(cargar)
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <div>
        <h1>Categorías</h1>
        <p>Organiza el catálogo por ocasiones y tipos de arreglo.</p>
      </div>
      <button type="button" class="boton" @click="nueva">Añadir nueva categoría</button>
    </header>

    <input v-model="busqueda" class="buscador" placeholder="Buscar categorías..." />

    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>

    <p v-if="cargando" class="pendiente">Cargando categorías…</p>
    <div v-else class="tarjetas">
      <article v-for="c in categoriasFiltradas" :key="c.id" class="tarjeta">
        <h3>{{ c.name }}</h3>
        <p>{{ c.description || 'Sin descripción' }}</p>
        <div class="acciones">
          <button type="button" class="boton-secundario" @click="editar(c)">Editar</button>
          <button type="button" class="boton-secundario" @click="eliminar(c)">Eliminar</button>
        </div>
      </article>
      <p v-if="!categoriasFiltradas.length" class="pendiente">No hay categorías registradas</p>
    </div>

    <div v-if="mostrarModal" class="fondo-modal" @click.self="mostrarModal = false">
      <form class="formulario tarjeta modal" @submit.prevent="guardar">
        <h2>{{ categoria.id ? 'Editar categoría' : 'Añadir nueva categoría' }}</h2>
        <label class="campo">
          Nombre de la categoría *
          <input
            v-model="categoria.name"
            placeholder="Ej. Día de las Madres, Graduaciones..."
            maxlength="50"
            required
          />
        </label>
        <label class="campo">
          Descripción o nota comercial (opcional)
          <textarea
            v-model="categoria.description"
            rows="3"
            maxlength="255"
            placeholder="Fechas clave, recomendaciones de empaque..."
          ></textarea>
        </label>
        <p v-if="errorModal" class="mensaje-error" role="alert">{{ errorModal }}</p>
        <div class="fila-entre">
          <button type="button" class="boton-secundario" @click="mostrarModal = false">
            Cancelar
          </button>
          <button type="submit" class="boton" :disabled="guardando">
            {{ guardando ? 'Guardando…' : 'Guardar' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
