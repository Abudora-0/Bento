<div align="center">

<img src="../logo.svg" alt="Bento" width="260">

# Bento

Una hoja de contactos para todo lo que guardas.

[English](../../README.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · Español · [Français](README.fr.md) · [العربية](README.ar.md)

</div>

> Esta es una traducción resumida. El [README en inglés](../../README.md) tiene todos los detalles.

## Qué es

Bento es un gestor de marcadores autoalojado en dos partes: una extensión de navegador que captura la pestaña que estás viendo y un sitio web que muestra tus capturas como una hoja de contactos.

Cada página guardada es un fotograma numerado, con la parte superior de la página (su titular) y debajo el título, la carpeta y la fecha. Cada cuenta tiene su propia hoja y nadie más puede verla.

![La hoja de Bento: páginas guardadas como fotogramas numerados](../sheet.png)

## Pruébalo

Hay una versión en línea en **[bentto.vercel.app](https://bentto.vercel.app)**. El registro pide este código de invitación:

```
f1c0485e0e3a
```

## Instalar la extensión

Descarga el último zip desde [Releases](https://github.com/Abudora-0/Bento/releases/latest) y después:

1. Descomprímelo.
2. Abre `chrome://extensions` o `edge://extensions`.
3. Activa el **Modo de desarrollador**, elige **Cargar descomprimida** y selecciona la carpeta.
4. Abre la ventana de la extensión y pega la dirección de tu sitio y tu token. El token está en **Settings** en el sitio.

Funciona en Chrome, Edge, Brave, Arc, Vivaldi y Opera. Todavía no hay versión para Firefox.

## Funciones

- Guarda con un clic el título, la dirección, el icono y una imagen de la parte superior de la página
- Captura rápida con `Ctrl+Shift+S`, sin abrir la ventana
- Añade enlaces a mano o importa los marcadores de tu navegador
- Ordena los fotogramas arrastrándolos, con cuatro diseños
- Carpetas, etiquetas, estrellas y búsqueda
- Inicio de sesión con correo o usuario, y bloqueo automático

## Atajos de teclado

| Tecla | Acción |
| --- | --- |
| `/` | Buscar |
| `Ctrl+K` | Paleta de comandos |
| `Arrows` | Moverse entre fotogramas |
| `Space` | Ampliar un fotograma |
| `Enter` | Abrir la página |
| `s` | Marcar o desmarcar con estrella |
| `x` | Seleccionar el fotograma |

## Ejecuta tu propio Bento

Necesitas Node 22.18 o posterior y una cuenta gratuita de [Turso](https://turso.tech).

```bash
cd website
npm install
cp .env.example .env.local
# .env.local
npm run db:push
npm run dev
```

Rellena `.env.local`:

| | |
| --- | --- |
| `BENTO_SECRET` | Clave con la que se firman las cookies de sesión. `openssl rand -hex 32` |
| `TURSO_DATABASE_URL` | Dirección de tu base de datos Turso |
| `TURSO_AUTH_TOKEN` | Token de la base de datos |
| `BENTO_INVITE_CODE` | Opcional. Si la defines, el registro la pedirá |

En Vercel, pon **Root Directory** en `website`, conecta un almacén **Blob** (ahí se guardan las imágenes) y añade las variables anteriores.

## Privacidad

- Bento no tiene un servidor central. La extensión solo se comunica con la dirección que tú indiques.
- El título, la dirección, el icono y la imagen de la página se toman solo cuando abres la ventana o pulsas el atajo. Desde la ventana no se envía nada hasta que pulsas Capture.
- Permisos: `activeTab`, `scripting`, `tabs` y `storage`. No pide permisos sobre sitios.
- Si usas el Bento de otra persona, esa persona puede leer la base de datos.

## Licencia

© 2026 Muhammad Abdullah. Todos los derechos reservados. Puedes leer el código y ejecutarlo para tu uso personal. Para publicarlo o venderlo necesitas permiso por escrito. Consulta [LICENSE](../../LICENSE).
