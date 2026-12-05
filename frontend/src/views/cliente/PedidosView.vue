<template>
  <div class="pedidos-container">

    <!-- Encabezado -->
    <section class="header-section">
      <h1>Pedidos</h1>
      <p>
        Gestión y seguimiento de tus arreglos florales solicitados.
        Cada tallo es seleccionado a mano al amanecer por nuestros maestros floristas.
      </p>
    </section>

    <!-- Card Producto -->
    <section class="pedido-card">
      <div class="producto-imagen">
        <img
          src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800"
          alt="Bouquet"
        />
        <button class="favorito">
          ❤️
        </button>
      </div>

      <div class="producto-info">

        <h2>Bouquet Silvestre Sol de Campo</h2>

        <div class="descripcion-box">
          <span>DESCRIPCIÓN BOTÁNICA</span>
          <p>
            Girasoles de cultivo sustentable combinados con manzanilla silvestre,
            follaje fresco de eucalipto aromático y envoltura de papel kraft artesanal
            sellado con laca.
          </p>
        </div>

        <div class="detalles">
          ✿ Ocasión:
          <strong>Cumpleaños Radiante / Agradecimiento</strong>
        </div>

        <div class="compra">
          <div class="cantidad">
            <span>Cantidad:</span>

            <div class="contador">
              <button @click="disminuir">-</button>
              <span>{{ cantidad }}</span>
              <button @click="aumentar">+</button>
            </div>
          </div>

          <div class="precio">
            <small>Precio:</small>
            <h3>$890.00 MXN</h3>
          </div>
        </div>

        <button class="eliminar">
          🗑️ Quitar de la lista de pedidos
        </button>

      </div>
    </section>

    <!-- Estado -->
    <section class="estado-card">

      <div class="estado-icono">
        🌿
      </div>

      <div>
        <h3>Estado de Preparación</h3>

        <p>
          Tu ramo se encuentra actualmente en hidratación profunda y armado por
          la maestra florista en nuestro taller de Torreón.
          <strong>Entrega garantizada hoy antes de las 18:00 hrs.</strong>
        </p>
      </div>

    </section>

    <!-- Dedicatoria -->
    <section class="mensaje-card">

      <h3>📝 Dedicatoria Artesanal Caligráfica</h3>

      <p>
        Incluimos una tarjeta de algodón sellada en sobre verjurado sin costo adicional.
        Escribe el mensaje que acompañará tus flores:
      </p>

      <textarea
        v-model="mensaje"
        maxlength="250"
        placeholder="Ej: Que la luz de estos girasoles llene de alegría tu día. Con todo mi cariño..."
      />

      <span class="contador-texto">
        {{ mensaje.length }} / 250 caracteres
      </span>

    </section>

  </div>
</template>

<script setup>
import { ref } from "vue";

const cantidad = ref(1);
const mensaje = ref("");

const aumentar = () => {
  cantidad.value++;
};

const disminuir = () => {
  if (cantidad.value > 1) {
    cantidad.value--;
  }
};
</script>

<style scoped>
.pedidos-container {
  max-width: 1200px;
  margin: auto;
  padding: 30px;
  background: #f6f3ee;
}

.header-section h1 {
  color: #1f4537;
  margin-bottom: 10px;
}

.header-section p {
  color: #6f6f6f;
  max-width: 700px;
}

.pedido-card {
  background: white;
  border-radius: 12px;
  padding: 25px;
  margin-top: 25px;

  display: flex;
  gap: 25px;
}

.producto-imagen {
  position: relative;
  width: 260px;
}

.producto-imagen img {
  width: 100%;
  border-radius: 10px;
  display: block;
}

.favorito {
  position: absolute;
  top: 10px;
  right: 10px;

  border: none;
  background: white;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  cursor: pointer;
}

.producto-info {
  flex: 1;
}

.producto-info h2 {
  color: #2c4339;
  margin-bottom: 15px;
}

.descripcion-box {
  background: #f5f2ee;
  padding: 15px;
  border-radius: 8px;
}

.descripcion-box span {
  font-size: 12px;
  color: #999;
  letter-spacing: 1px;
}

.descripcion-box p {
  margin-top: 8px;
  color: #555;
}

.detalles {
  margin-top: 15px;
  color: #5d5d5d;
}

.compra {
  margin-top: 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cantidad {
  display: flex;
  align-items: center;
  gap: 15px;
}

.contador {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
}

.contador button {
  width: 35px;
  height: 35px;
  border: none;
  background: #f2f2f2;
  cursor: pointer;
}

.contador span {
  width: 40px;
  text-align: center;
}

.precio {
  text-align: right;
}

.precio small {
  color: #666;
}

.precio h3 {
  color: #214535;
}

.eliminar {
  margin-top: 20px;
  background: none;
  border: none;
  color: #8b6b64;
  cursor: pointer;
}

.estado-card {
  margin-top: 25px;
  background: white;
  border-radius: 12px;
  padding: 20px;

  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.estado-icono {
  width: 45px;
  height: 45px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;
  background: #234936;
  color: white;
}

.estado-card h3 {
  color: #234936;
}

.estado-card p {
  color: #666;
}

.mensaje-card {
  margin-top: 25px;
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.mensaje-card h3 {
  color: #5a3d34;
}

.mensaje-card p {
  color: #666;
}

.mensaje-card textarea {
  width: 100%;
  min-height: 120px;

  border: none;
  background: #f5f2ee;
  border-radius: 8px;

  margin-top: 15px;
  padding: 15px;
  resize: none;
}

.contador-texto {
  display: block;
  text-align: right;
  margin-top: 10px;
  color: #888;
  font-size: 12px;
}

/* RESPONSIVE */

@media (max-width: 768px) {
  .pedido-card {
    flex-direction: column;
  }

  .producto-imagen {
    width: 100%;
  }

  .compra {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .precio {
    text-align: left;
  }

  .pedidos-container {
    padding: 15px;
  }
}
</style>