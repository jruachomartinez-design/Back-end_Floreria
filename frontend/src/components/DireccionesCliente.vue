<script setup>
// RF-USER-13: el cliente agrega, modifica y elimina sus direcciones de entrega.
// Las direcciones se deduplican en el back (tabla addresses compartida), así que
// "modificar" registra la nueva dirección y re-apunta el vínculo del cliente hacia ella.
import { onMounted, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import {
  crearDireccion,
  obtenerDireccionesDeUsuario,
  vincularDireccionCliente,
  actualizarDireccionCliente,
  eliminarDireccionCliente,
} from '@/services/direccionesService'

const auth = useAuthStore()

const direcciones = ref([])
const cargando = ref(true)
const error = ref('')
const aviso = ref('')

const formularioAbierto = ref(false)
const guardando = ref(false)
const editandoId = ref(null) // id del registro customer-address que se edita
const form = reactive({ street: '', number: '', neighborhood: '', city: '' })

const formatear = (a) => (a ? `${a.street} ${a.number}, ${a.neighborhood}, ${a.city}` : '—')

async function cargar() {
  cargando.value = true
  try {
    direcciones.value = await obtenerDireccionesDeUsuario(auth.userId)
  } catch (err) {
    error.value = err.message || 'No se pudieron cargar tus direcciones.'
  } finally {
    cargando.value = false
  }
}

function abrirNueva() {
  editandoId.value = null
  Object.assign(form, { street: '', number: '', neighborhood: '', city: '' })
  error.value = ''
  formularioAbierto.value = true
}

function abrirEdicion(registro) {
  editandoId.value = registro.id
  Object.assign(form, {
    street: registro.address?.street ?? '',
    number: registro.address?.number ?? '',
    neighborhood: registro.address?.neighborhood ?? '',
    city: registro.address?.city ?? '',
  })
  error.value = ''
  formularioAbierto.value = true
}

function mostrarAviso(texto) {
  aviso.value = texto
  setTimeout(() => (aviso.value = ''), 3000)
}

async function guardar() {
  guardando.value = true
  error.value = ''
  try {
    const datos = {
      street: form.street.trim(),
      number: form.number.trim(),
      neighborhood: form.neighborhood.trim(),
      city: form.city.trim(),
    }
    const direccion = await crearDireccion(datos)
    if (editandoId.value) {
      await actualizarDireccionCliente(editandoId.value, direccion.id)
      mostrarAviso('Dirección actualizada.')
    } else {
      await vincularDireccionCliente(auth.userId, direccion.id)
      mostrarAviso('Dirección agregada.')
    }
    formularioAbierto.value = false
    await cargar()
  } catch (err) {
    error.value =
      err.status === 409
        ? 'Esa dirección ya está registrada en tu cuenta.'
        : err.message || 'No se pudo guardar la dirección.'
  } finally {
    guardando.value = false
  }
}

async function eliminar(registro) {
  if (!confirm(`¿Eliminar la dirección "${formatear(registro.address)}"?`)) return
  error.value = ''
  try {
    await eliminarDireccionCliente(registro.id)
    mostrarAviso('Dirección eliminada.')
    await cargar()
  } catch (err) {
    error.value = err.message || 'No se pudo eliminar la dirección.'
  }
}

onMounted(cargar)
</script>

<template>
  <section class="profile-card direcciones-card" aria-label="Direcciones de entrega">
    <div class="direcciones-encabezado">
      <h2 class="card-section-title">Direcciones de entrega</h2>
      <button v-if="!formularioAbierto" type="button" class="boton-secundario" @click="abrirNueva">
        Agregar dirección
      </button>
    </div>

    <p v-if="aviso" class="aviso" role="status">{{ aviso }}</p>
    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>

    <form v-if="formularioAbierto" class="formulario direcciones-form" @submit.prevent="guardar">
      <div class="fila">
        <label class="campo"
          >Calle <input v-model="form.street" maxlength="100" required autocomplete="address-line1"
        /></label>
        <label class="campo">Número <input v-model="form.number" maxlength="10" required /></label>
      </div>
      <div class="fila">
        <label class="campo"
          >Colonia <input v-model="form.neighborhood" maxlength="80" required
        /></label>
        <label class="campo"
          >Ciudad <input v-model="form.city" maxlength="60" required autocomplete="address-level2"
        /></label>
      </div>
      <div class="fila-entre">
        <button type="button" class="boton-secundario" @click="formularioAbierto = false">
          Cancelar
        </button>
        <button type="submit" class="boton" :disabled="guardando">
          {{ guardando ? 'Guardando…' : editandoId ? 'Guardar cambios' : 'Agregar' }}
        </button>
      </div>
    </form>

    <p v-if="cargando" class="pendiente">Cargando direcciones…</p>
    <ul v-else-if="direcciones.length" class="direcciones-lista">
      <li v-for="registro in direcciones" :key="registro.id">
        <span>{{ formatear(registro.address) }}</span>
        <span class="acciones">
          <button type="button" class="boton-secundario" @click="abrirEdicion(registro)">
            Editar
          </button>
          <button type="button" class="boton-secundario" @click="eliminar(registro)">
            Eliminar
          </button>
        </span>
      </li>
    </ul>
    <p v-else-if="!formularioAbierto" class="pendiente">
      Aún no tienes direcciones. Se guardan automáticamente al hacer tu primera compra.
    </p>
  </section>
</template>

<style scoped>
.direcciones-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.direcciones-encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.direcciones-lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.direcciones-lista li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}
</style>
