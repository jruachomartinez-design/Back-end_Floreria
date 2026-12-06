<script setup>
// Detalle del pedido y cambio de estado (RF-ADMIN-09, 11), frame "Detalle de Orden"
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { obtenerPedidoPorId, actualizarEstadoPedido, totalPedido } from '@/services/pedidosService'
import { formatearFechaEntrega } from '@/utils/fechas'

const route = useRoute()
const idPedido = route.params.id

const pedido = ref(null)
const cargando = ref(true)
const error = ref('')
const aviso = ref('')
const guardandoEstado = ref(false)

const cliente = computed(() => pedido.value?.user ?? null)
const direccion = computed(() => {
  const p = pedido.value
  if (!p) return '—'
  return `${p.delivery_street} ${p.delivery_number}, ${p.delivery_neighborhood}, ${p.delivery_city}`
})
const fechaEntrega = computed(() =>
  pedido.value ? formatearFechaEntrega(pedido.value.order_date) : '—',
)

async function cambiarEstado(nuevo) {
  const anterior = pedido.value.status
  pedido.value.status = nuevo
  guardandoEstado.value = true
  error.value = ''
  try {
    await actualizarEstadoPedido(idPedido, nuevo)
    aviso.value = 'Estado actualizado.'
    setTimeout(() => (aviso.value = ''), 3000)
  } catch (err) {
    pedido.value.status = anterior
    error.value = err.message || 'No se pudo actualizar el estado.'
  } finally {
    guardandoEstado.value = false
  }
}

// La atención del pedido continúa por WhatsApp (RF-ADMIN-09).
const enlaceWhatsApp = computed(() => {
  const telefono = (cliente.value?.phone ?? '').replace(/\D/g, '')
  if (!telefono) return null
  const numero = telefono.length === 10 ? `52${telefono}` : telefono
  const texto = encodeURIComponent(
    `Hola ${cliente.value.first_name}, te escribimos de Florería Zantedeschia sobre tu pedido #${idPedido}.`,
  )
  return `https://wa.me/${numero}?text=${texto}`
})

onMounted(async () => {
  try {
    pedido.value = await obtenerPedidoPorId(idPedido)
  } catch (err) {
    error.value =
      err.status === 404 ? 'El pedido no existe.' : err.message || 'No se pudo cargar el pedido.'
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="vista">
    <RouterLink to="/admin/pedidos">← Volver a pedidos</RouterLink>
    <h1>Pedido #{{ idPedido }}</h1>

    <p v-if="cargando" class="pendiente">Cargando pedido…</p>
    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
    <p v-if="aviso" class="aviso" role="status">{{ aviso }}</p>

    <template v-if="pedido">
      <div class="dos-columnas">
        <article class="tarjeta">
          <h2>Cliente</h2>
          <dl class="datos">
            <dt>Nombre</dt>
            <dd>
              {{
                cliente
                  ? `${cliente.first_name} ${cliente.last_name} ${cliente.second_last_name ?? ''}`
                  : '—'
              }}
            </dd>
            <dt>Correo</dt>
            <dd>{{ cliente?.email ?? '—' }}</dd>
            <dt>Teléfono</dt>
            <dd>{{ cliente?.phone ?? '—' }}</dd>
          </dl>
        </article>

        <article class="tarjeta">
          <h2>Entrega</h2>
          <dl class="datos">
            <dt>Fecha de entrega</dt>
            <dd>{{ fechaEntrega }}</dd>
            <dt>Dirección</dt>
            <dd>{{ direccion }}</dd>
          </dl>
          <label class="campo">
            Estado
            <select
              :value="pedido.status"
              :disabled="guardandoEstado"
              @change="cambiarEstado($event.target.value)"
            >
              <option value="reserved">Apartado</option>
              <option value="paid">Pagado</option>
              <option value="fulfilled">Entregado (atendido)</option>
            </select>
          </label>
        </article>
      </div>

      <article class="tarjeta">
        <h2>Productos</h2>
        <div class="tabla-scroll">
          <table v-if="pedido.order_items?.length" class="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio unitario</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in pedido.order_items" :key="item.id">
                <td>{{ item.product?.name ?? `Producto #${item.productId}` }}</td>
                <td>{{ item.quantity }}</td>
                <td>${{ Number(item.unit_price).toFixed(2) }}</td>
                <td>${{ (Number(item.unit_price) * item.quantity).toFixed(2) }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th colspan="3">Total</th>
                <th>${{ totalPedido(pedido).toFixed(2) }} MXN</th>
              </tr>
            </tfoot>
          </table>
          <p v-else class="pendiente">Sin productos</p>
        </div>
      </article>

      <article class="tarjeta">
        <h2>Contactar al cliente</h2>
        <p>Continúa la atención del pedido por WhatsApp.</p>
        <a
          v-if="enlaceWhatsApp"
          :href="enlaceWhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          class="boton"
        >
          Enviar mensaje por WhatsApp
        </a>
        <p v-else class="pendiente">El cliente no registró teléfono.</p>
      </article>
    </template>
  </section>
</template>
