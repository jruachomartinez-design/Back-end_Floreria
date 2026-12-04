<template>
  <footer class="footer-zantedeschia">
    <div class="contenedor">

      <!-- Logo y descripción -->
      <div class="lado-derecho">
        <RouterLink to="/" class="logo">
         <img :src="logo" alt="Zantedeschia Florería" />
        </RouterLink>

        <p class="descripcion">
          Florería dedicada a celebrar <br>
          historias de amor, amistad y gratitud con la naturaleza más<br>
          selecta.
        </p>
      </div>

      <!-- Información de contacto -->
      <div class="lado-izquierdo">
        <h3>Contáctanos</h3>
        <hr class="linea-titulo" />

        <ul class="info-contacto">

          <li>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <path
                d="M3.654 1.328a.678.678 0 0 1 .737-.135l2.522 1.01c.294.117.446.44.356.745l-.547 2.19a.678.678 0 0 1-.645.48l-1.465.083a11.7 11.7 0 0 0 5.688 5.688l.083-1.465a.678.678 0 0 1 .48-.645l2.19-.547a.678.678 0 0 1 .745.356l1.01 2.522a.678.678 0 0 1-.135.737l-1.146 1.146a1.745 1.745 0 0 1-1.81.43c-2.16-.72-4.16-2.16-6.16-4.16s-3.44-4-4.16-6.16a1.745 1.745 0 0 1 .43-1.81z"
              />
            </svg>

            <span>Teléfono: +52 871 720 4400</span>
          </li>

          <li>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"
              />
            </svg>

            <span>Correo: contacto@zantedeschia.mx</span>
          </li>

          <li>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"
              />
              <path
                d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"
              />
            </svg>

            <span>
              Horario: Lunes a Sábado: 8:00 - 19:00 hrs<br />
              Domingo: 9:00 - 15:00 hrs
            </span>
          </li>

        </ul>
      </div>

    </div>

    <div class="pie-inferior">
      <span>© 2025 Zantedeschia Florería. Todos los derechos reservados.</span>
      <span>Garantía de Frescura</span>
    </div>
  </footer>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500&display=swap');

.footer-zantedeschia {
  background-color: #f4f1ec;
  border-top: 1px solid #e6e0d6;
  padding: 3.5rem 2rem 2rem;
  font-family: 'Montserrat', sans-serif;
  color: #555a56;
}

.contenedor {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 3rem;
  padding-bottom: 2.5rem;
}

.logo img {
  width: 200px;
  height: 120px;
  object-fit: contain;
}

.descripcion {
  margin-top: 1rem;
  font-size: 13px;
  line-height: 1.7;
  color: #6b706c;
}

.lado-izquierdo {
  min-width: 340px;
}

.lado-izquierdo h3 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 20px;
  color: #2f4f3e;
}

.linea-titulo {
  border: none;
  border-top: 1px solid #e0dad0;
  margin: 1rem 0;
}

.info-contacto {
  list-style: none;
  padding: 0;
}

.info-contacto li {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  line-height: 1.6;
}

.info-contacto svg {
  flex-shrink: 0;
  color: #2f4f3e;
  margin-top: 3px;
}

.pie-inferior {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid #e0dad0;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #8a8e8a;
}

@media (max-width: 768px) {
  .contenedor {
    flex-direction: column;
  }

  .lado-izquierdo {
    min-width: 100%;
  }

  .pie-inferior {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
}
</style>

<script setup>
import logo from '@/assets/imagenes/flower-shop-logo.png'
</script>