# Bóveda IA — Frontend (interfaz web)

Interfaz web de **Bóveda IA**, un sistema para almacenar, organizar y proteger documentos digitales con
cifrado e inteligencia artificial. Muestra los documentos, la búsqueda inteligente, el análisis con IA, las
alertas de seguridad y la administración de usuarios. No guarda ni descifra nada: todo lo pide a la API.

**React 18 · React Router 6 · Vite 5 · CSS propio**

La API está en el repositorio `boveda-ia-backend`.

```
boveda-ia-frontend/
├── src/
│   ├── pages/        una pantalla por archivo (panel, documentos, búsqueda, alertas, usuarios…)
│   ├── components/   marco, panel de detalle, zona de carga, iconos y gráficas propias
│   ├── context/      sesión, tema claro/oscuro y avisos
│   ├── api/client.js todas las llamadas a la API
│   ├── utils/        etiquetas, colores y formatos
│   └── styles/       tokens.css (paleta, fuentes, medidas) y app.css
├── public/           ícono y script del tema
├── vercel.json       rutas y cabeceras de seguridad para Vercel
└── .env.production   URL pública de la API
```

## 1. Pantallas

| Ruta | Pantalla | Quién la ve |
|---|---|---|
| `/login` | Inicio de sesión (muestra si el servidor está en línea o despertando) | público |
| `/panel` | Estado de la bóveda: indicadores y gráficas | todos |
| `/documentos` | Listar, filtrar, subir, descargar, compartir, versiones y correcciones | todos |
| `/buscar` | Búsqueda inteligente dentro de documentos cifrados | todos |
| `/analizar` | Analizar un archivo con IA sin guardarlo | todos |
| `/papelera` | Restaurar o eliminar definitivamente | admin, editor |
| `/alertas` | Alertas de seguridad y modelo de anomalías | admin |
| `/seguridad` | Llavero, rotación de llave y reentrenamiento | admin |
| `/usuarios` | Usuarios, roles, bloqueos | admin |
| `/bitacora` | Bitácora de accesos | admin |

El frontend oculta opciones según el rol para que la interfaz sea clara, pero los permisos reales los
verifica siempre la API.

## 2. Ejecutar en tu computador

Necesitas **Node.js 18+** y la API encendida (repositorio `boveda-ia-backend`, `python run.py`).

```bash
npm install        # solo la primera vez
npm run dev
```

Abre <http://localhost:5173>. Vite redirige `/api` a `http://127.0.0.1:8000`, así que no hay que configurar
nada. Para apuntar a otra API, copia `.env.example` como `.env.local` y define `VITE_API_URL`.

## 3. Sesión y API

- El token JWT se guarda en `sessionStorage`: sobrevive a una recarga y se borra al cerrar la pestaña.
- Si la API responde 401, la sesión se cierra y se pide iniciar sesión de nuevo.
- Los errores se muestran como mensajes en español (sin conexión, datos inválidos, falla del servidor).

## 4. Diseño

Paleta "bóveda / archivo" (marfil, verde bóveda y latón), tipografías Lora, Nunito y JetBrains Mono (Google
Fonts), formas redondeadas, tema claro y oscuro (sigue al sistema o al botón del encabezado) y versión celular.
Los estados nunca dependen solo del color y las animaciones se desactivan si el sistema pide reducir el
movimiento.

## 5. Despliegue en Vercel

La URL de la API está en `.env.production` (`VITE_API_URL=https://boveda-ia-api.onrender.com`), así que no
hace falta definir variables en Vercel.

**Si ya tienes el proyecto `boveda-ia` en Vercel** (conectado al repositorio anterior):

1. Vercel → proyecto `boveda-ia` → **Settings → Git** → desconecta el repositorio anterior y conecta
   `boveda-ia-frontend`.
2. **Settings → Build and Deployment** → **Root Directory** vacío (antes era `frontend`), Framework Preset
   `Vite`, Output Directory `dist`.
3. **Deployments → ⋯ → Redeploy**. La URL `https://boveda-ia.vercel.app` se mantiene.

**Desde cero:** Vercel → **Add New → Project** → importa este repositorio (preset Vite). Si la URL que te
asigna Vercel es distinta de `https://boveda-ia.vercel.app`, agrégala a `VAULT_CORS_ORIGINS` en Render.

`vercel.json` envía todas las rutas a `index.html` y añade cabeceras de seguridad: Content-Security-Policy
(solo scripts propios, conexión solo a la API y fuentes de Google Fonts), HSTS, X-Frame-Options, nosniff,
Referrer-Policy y Permissions-Policy.

| Síntoma | Causa probable |
|---|---|
| Vercel muestra 404 o "FUNCTION_INVOCATION_FAILED" | Root Directory no está vacío o el preset no es Vite |
| "No se pudo contactar el servidor" | La API está caída o dormida (plan gratuito de Render): espera ~1 minuto |
| Consola: `blocked by CORS policy` | La URL de Vercel no está en `VAULT_CORS_ORIGINS` de la API |
| Consola: `violates Content Security Policy` | La URL de la API no coincide con `connect-src` en `vercel.json` |

Si cambias la URL de la API, actualiza `.env.production` **y** la línea `connect-src` de `vercel.json`.
