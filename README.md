# ClearPAI — Mockup móvil (Banco Sabadell)

Prototipo de demo para hackathon de **ClearPAI**, una funcionalidad integrada en la app de Banco Sabadell para controlar suscripciones, detectar subidas de precio, gestionar free trials y facilitar cancelaciones seguras.

Mockup visual: **sin backend, sin lógica bancaria real, sin APIs externas**. Todos los datos son ficticios y las acciones (cancelaciones, bloqueos, emails) están simuladas.

## Stack

React 18 + Vite + Tailwind CSS 3 + lucide-react (iconos).

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre la URL que indique Vite (normalmente http://localhost:5173). La app se muestra dentro de un marco de móvil centrado (390 × 844).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Pantallas

1. **Dashboard** — gasto mensual, ahorro, alertas inteligentes, resumen rápido y acciones rápidas. Es la pantalla más pulida.
2. **Suscripciones** — buscador, filtros y lista de pagos recurrentes.
3. **Detalle de suscripción** — caso Netflix con subida de precio e histórico.
4. **Añadir suscripción manual** — formulario con vinculación a un movimiento bancario.
5. **Free trials** — pruebas activas y posible gasto.
6. **Programar cancelación** — recordatorio antes del fin de prueba.
7. **Cancelar suscripción** — flujo de cancelación segura en 3 pasos.
8. **Ahorro** — evolución, logros y refuerzo positivo.
9. **Ajustes** — alertas, suscripciones y seguridad.

## Cancelación segura

El flujo está diseñado para no bloquear cobros legítimos:

1. El usuario cancela primero **en el proveedor** (link o email).
2. Después **confirma la baja en ClearPAI** (checklist).
3. Solo entonces ClearPAI **revisa/controla futuros cobros** relacionados.

El paso de control de cobros permanece bloqueado hasta confirmar la baja.

## Estructura

```
src/
  App.jsx                 navegación + estado mock
  data/mockData.js        datos ficticios
  components/             MobileShell, Header, BottomNav, UI, charts, etc.
  screens/                las 9 pantallas
```
