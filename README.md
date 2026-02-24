# Consultoría Noel MVP

MVP SaaS para consultoría empresarial construido con React + Vite + TailwindCSS.

## Ejecutar

```bash
npm install
npm run dev
```

## Troubleshooting (Windows / PowerShell)

Si ves errores como `ENOTCACHED`, `ECONNREFUSED 127.0.0.1:9` o `EPERM` en cache:

```powershell
$env:NPM_CONFIG_OFFLINE='false'
Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
Remove-Item Env:ALL_PROXY -ErrorAction SilentlyContinue
npm install --offline=false --cache .npm-cache
npm run dev
```

## Incluye

- Login demo
- Dashboard con KPIs, gráfico mock y actividad reciente
- Módulo de clientes con tabla moderna y modal de creación
- Módulo de proyectos con cards y progreso animado
- Módulo de tareas con checklist por proyecto
- Sidebar desktop + navegación móvil
- Dark mode toggle
- Microinteracciones con Framer Motion

## Estructura

```text
src/
 +-- components/
 +-- layouts/
 +-- pages/
 +-- services/
 +-- hooks/
 +-- context/
 +-- data/
 +-- App.jsx
```

