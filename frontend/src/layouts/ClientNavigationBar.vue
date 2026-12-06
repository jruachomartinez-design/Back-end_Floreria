<template>
  <header class="header">
    <div class="barraDeNavegacion">

      <!-- Logo -->
      <RouterLink to="/" class="logo">
        <img :src="logo" alt="Zantedeschia Florería" />
      </RouterLink>

      <!-- Navegación -->
      <div class="navegacion">

        <nav class="elementosNavegacion" :class="{ 'is-open': menuOpen }">
          <ul>
            <li>
              <RouterLink
                to="/"
                exact-active-class="active"
                @click="menuOpen = false"
              >
                INICIO
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/flores"
                active-class="active"
                @click="menuOpen = false"
              >
                FLORES
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/nosotros"
                active-class="active"
                @click="menuOpen = false"
              >
                NOSOTROS
              </RouterLink>
            </li>

            <li v-if="auth.esAdmin">
              <RouterLink to="/admin" class="enlace-panel" @click="menuOpen = false">
                PANEL DE ADMINISTRACIÓN
              </RouterLink>
            </li>

            <!-- Pedidos y favoritos son del cliente; el admin los gestiona desde su panel -->
            <li v-if="!auth.esAdmin">
              <RouterLink
                to="/pedidos"
                active-class="active"
                @click="menuOpen = false"
              >
                PEDIDOS
              </RouterLink>
            </li>

            <li v-if="!auth.esAdmin">
              <RouterLink
                to="/favoritos"
                active-class="active"
                @click="menuOpen = false"
              >
                FAVORITOS
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Iconos -->
        <div class="iconosAccion">

          <!-- Usuario -->
          <RouterLink
            :to="auth.esAdmin ? '/admin/cuenta' : auth.estaLogueado ? '/perfil' : '/iniciar-sesion'"
            class="icono-link"
            :title="auth.esAdmin ? 'Mi cuenta' : auth.estaLogueado ? 'Mi perfil' : 'Iniciar sesión'"
            :aria-label="auth.esAdmin ? 'Mi cuenta' : auth.estaLogueado ? 'Mi perfil' : 'Iniciar sesión'"
            @click="menuOpen = false"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" />
            </svg>
          </RouterLink>

          <!-- Carrito (no aplica para el admin) -->
          <RouterLink
            v-if="!auth.esAdmin"
            to="/carrito"
            class="icono-link icono-carrito"
            title="Ver carrito"
            aria-label="Ver carrito"
            @click="menuOpen = false"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M6 7h12l-1 12H7L6 7z" />
              <path d="M9 7V5a3 3 0 1 1 6 0v2" />
            </svg>
            <span v-if="carrito.totalPiezas > 0" class="carrito-badge">
              {{ carrito.totalPiezas > 99 ? '99+' : carrito.totalPiezas }}
            </span>
          </RouterLink>

          <!-- Menú móvil -->
          <button
            class="menu-toggle"
            @click="menuOpen = !menuOpen"
            :aria-expanded="menuOpen"
            aria-label="Abrir menú"
          >
            ☰
          </button>

        </div>

      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import logo from '@/assets/imagenes/flower-shop-logo.png'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'

const menuOpen = ref(false)
const auth = useAuthStore()
const carrito = useCarritoStore()
</script>

<style scoped>
.enlace-panel {
  font-weight: 700;
  color: #8c2a1f;
}

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500&display=swap');

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #f4f1ec;
  border-bottom: 1px solid #e5ded3;
}

.barraDeNavegacion {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2.5rem;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.logo img {
  width: 220px;
  height: auto;
  object-fit: contain;
}

.navegacion {
  display: flex;
  align-items: center;
  gap: 50px;
}

.elementosNavegacion ul {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 38px;
  padding: 0;
  margin: 0;
}

.elementosNavegacion a {
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: #3e4a42;
  text-decoration: none;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.3s ease;
  position: relative;
}

.elementosNavegacion a:hover {
  color: #2f4f3e;
}

.elementosNavegacion a.active {
  color: #2f4f3e;
}

.elementosNavegacion a.active::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 2px;
  background-color: #2f4f3e;
}

.iconosAccion {
  display: flex;
  align-items: center;
  gap: 20px;
}

.icono-link {
  display: flex;
  align-items: center;
  justify-content: center;

  color: #3e4a42;

  transition: all 0.3s ease;
}

.icono-link:hover {
  color: #2f4f3e;
}

.icono-link svg {
  width: 24px;
  height: 24px;
}

.icono-carrito {
  position: relative;
}

.carrito-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background-color: #2f4f3e;
  color: #f4f1ec;
  font-family: 'Montserrat', sans-serif;
  font-size: 11px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
}

.menu-toggle {
  display: none;

  background: none;
  border: none;

  cursor: pointer;
  color: #2f4f3e;

  font-size: 24px;
}

@media (max-width: 860px) {
  .barraDeNavegacion {
    padding: 1rem;
  }

  .logo img {
    width: 180px;
  }

  .menu-toggle {
    display: flex;
    align-items: center;
  }

  .elementosNavegacion {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;

    background-color: #f4f1ec;

    border-bottom: 1px solid #ece7df;
    padding: 1.25rem;

    display: none;
  }

  .elementosNavegacion.is-open {
    display: block;
  }

  .elementosNavegacion ul {
    flex-direction: column;
    align-items: center;
    gap: 18px;
  }

  .navegacion {
    gap: 15px;
  }
}
</style>
