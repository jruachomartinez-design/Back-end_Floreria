import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

// Store del carrito — Yuri, issue #28
// De momento vive solo en el front (en localStorage para que no se pierda al recargar),
// luego vemos si se guarda en el back
function leerCarritoGuardado() {
  try {
    const guardado = JSON.parse(localStorage.getItem('carrito') || '[]')
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}

export const useCarritoStore = defineStore('carrito', () => {
  const productos = ref(leerCarritoGuardado()) // { id, name, price, cantidad } (los mismos nombres que regresa el back)

  watch(productos, (nuevos) => localStorage.setItem('carrito', JSON.stringify(nuevos)), {
    deep: true,
  })

  const totalPiezas = computed(() => productos.value.reduce((suma, p) => suma + p.cantidad, 0))
  const total = computed(() => productos.value.reduce((suma, p) => suma + p.price * p.cantidad, 0))

  function agregar(producto, cantidad = 1) {
    const yaEsta = productos.value.find((p) => p.id === producto.id)
    if (yaEsta) {
      yaEsta.cantidad += cantidad
    } else {
      productos.value.push({ ...producto, cantidad })
    }
  }

  function quitar(id) {
    productos.value = productos.value.filter((p) => p.id !== id)
  }

  function vaciar() {
    productos.value = []
  }

  return { productos, totalPiezas, total, agregar, quitar, vaciar }
})
