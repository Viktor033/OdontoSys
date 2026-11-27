# Credenciales y Accesos por Rol — Sistema OdontoSys

| Rol | Responsable | Usuario (Email) | Contraseña | Pantalla Inicial | Módulos Habilitados (Sin pisarse) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Admin / Director Médico** | Dr. Ricardo Pérez | `admin@odontosys.com` | `Admin2026!` | `/` (Dashboard) | Dashboard Clínico (`/`), Odontograma Interactivo (`/odontograma`), Historiales Clínicos (`/historiales`), Pacientes (`/pacientes`), Staff e Inventario (`/admin`) y Configuración (`/config`). |
| **2. Secretaria / Recepción** | Laura Sánchez | `secretaria@odontosys.com` | `Secretaria2026!` | `/agenda` | Agenda Semanal y Cobro de Turnos (`/agenda` — Asistió / Confirmó / Canceló, pago completo o en cuotas) y Directorio de Pacientes (`/pacientes` — Alta, Presupuestos, WhatsApp). |
| **3. Contador / Finanzas** | Cr. Esteban Morales | `contador@odontosys.com` | `Contador2026!` | `/metricas` | Facturación Mensual Real y Métricas (`/metricas` — recaudado del mes, saldos en cuotas por cobrar) y Nomenclador de Aranceles y Obras Sociales (`/admin`). |

---

## Notas de Uso
- **URL de Inicio de Sesión:** `http://localhost:3000/login`
- **Cambio rápido de Rol:** También se puede cambiar entre los 3 perfiles desde el menú superior derecho haciendo clic en las iniciales del usuario activo.
