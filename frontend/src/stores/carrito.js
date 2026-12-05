import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

const CARRITO_STORAGE_KEY = 'zantedeschia_carrito'
const ENTREGA_STORAGE_KEY = 'zantedeschia_entrega'

function leerStorage(clave, respaldo) {
  try {
    const raw = localStorage.getItem(clave)
    return raw ? JSON.parse(raw) : respaldo
  } catch {
    return respaldo
  }
}

// Store del carrito — Yuri, issue #28
// Persistido en localStorage para conservar artículos y datos de entrega entre vistas/recargas
export const useCarritoStore = defineStore('carrito', () => {
  const productos = ref(leerStorage(CARRITO_STORAGE_KEY, []))
  const ultimoEliminado = ref(null)
  const datosEntrega = ref(leerStorage(ENTREGA_STORAGE_KEY, null))

  watch(
    productos,
    (lista) => {
      localStorage.setItem(CARRITO_STORAGE_KEY, JSON.stringify(lista))
    },
    { deep: true },
  )

  watch(
    datosEntrega,
    (datos) => {
      if (datos) {
        localStorage.setItem(ENTREGA_STORAGE_KEY, JSON.stringify(datos))
      } else {
        localStorage.removeItem(ENTREGA_STORAGE_KEY)
      }
    },
    { deep: true },
  )

  const totalPiezas = computed(() =>
    productos.value.reduce((suma, p) => suma + Number(p.cantidad || 0), 0),
  )

  const total = computed(() =>
    productos.value.reduce((suma, p) => suma + Number(p.price || 0) * Number(p.cantidad || 0), 0),
  )

  function agregar(producto, cantidad = 1) {
    const cant = Math.max(1, Number(cantidad) || 1)
    const precio = Number(producto.price ?? 0)
    const yaEsta = productos.value.find((p) => p.id === producto.id)

    if (yaEsta) {
      const limite = Number(yaEsta.stock) > 0 ? Number(yaEsta.stock) : Infinity
      yaEsta.cantidad = Math.min(yaEsta.cantidad + cant, limite)
      yaEsta.price = precio
    } else {
      const limite = Number(producto.stock) > 0 ? Number(producto.stock) : Infinity
      productos.value.push({
        ...producto,
        price: precio,
        cantidad: Math.min(cant, limite),
      })
    }
  }

  function actualizarCantidad(id, cantidad) {
    const num = Number(cantidad)
    if (Number.isNaN(num) || num <= 0) {
      quitar(id)
      return
    }
    const item = productos.value.find((p) => p.id === id)
    if (!item) return
    const limite = Number(item.stock) > 0 ? Number(item.stock) : Infinity
    item.cantidad = Math.min(num, limite)
  }

  function quitar(id) {
    const encontrado = productos.value.find((p) => p.id === id)
    if (encontrado) {
      ultimoEliminado.value = { ...encontrado }
    }
    productos.value = productos.value.filter((p) => p.id !== id)
  }

  function restaurarUltimo() {
    if (!ultimoEliminado.value) return
    const item = ultimoEliminado.value
    ultimoEliminado.value = null
    agregar(item, item.cantidad || 1)
  }

  function vaciar() {
    productos.value = []
    ultimoEliminado.value = null
  }

  function guardarDatosEntrega(datos) {
    datosEntrega.value = datos ? { ...datos } : null
  }

  function limpiarDatosEntrega() {
    datosEntrega.value = null
  }

  return {
    productos,
    ultimoEliminado,
    datosEntrega,
    totalPiezas,
    total,
    agregar,
    actualizarCantidad,
    quitar,
    restaurarUltimo,
    vaciar,
    guardarDatosEntrega,
    limpiarDatosEntrega,
  }
})
