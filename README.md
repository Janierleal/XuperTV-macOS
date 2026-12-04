# XuperTV-macOS

Adaptación experimental de XuperTV 3.1.97 para macOS Apple Silicon (ARM64), basada en Electron.

## Capturas reales en macOS

Capturas de la aplicación local abierta, tomadas el 2 de diciembre de 2026. Se observó el catálogo cargado y el cambio de sección. **No se verificó reproducción de vídeo, audio, DLNA ni estabilidad prolongada.** La barra de título y los controles de ventana se adaptan al nombre y al sistema macOS.

### Catálogo de películas

![Catálogo de películas en la aplicación local](docs/screenshots/xupertv-peliculas.jpg)

### Navegación

![Otra sección de la interfaz después de navegar](docs/screenshots/xupertv-navegacion.jpg)

Las imágenes documentan la interfaz. Las marcas y carátulas visibles pertenecen a sus respectivos titulares y no se relicencian como recursos del proyecto.

## Contenido y límites de esta copia

Repositorio **privado**, con código de escritorio, servicios, interfaz HTML/CSS/JS, manifiestos, archivo de dependencias y documentación. Conserva los avisos y créditos existentes.

No es todavía un paquete autónomo listo para instalar: faltan recursos gráficos y datos de catálogo cuyos permisos de redistribución no se han confirmado. Las capturas corresponden a la instalación local completa, no a una compilación del contenido reducido del repositorio.

Se excluyen `node_modules/`, `dist/`, DMG y ZIP, archivos de entorno y claves, `build/`, `ui/assets/`, `ui/images/`, `ui/data/` y `service/seeds-fallback.json`. Este último contiene 135 registros de sesión y no se ha subido. La detección anterior de un token incrustado en `service/magis.js` fue un falso positivo: coincidía con una búsqueda del texto `token=`. No se probaron credenciales contra servicios remotos. La revisión estática no constituye una auditoría de seguridad completa.

## Desarrollo local

Requisitos: macOS Apple Silicon y Node.js/npm para ARM64. Los siguientes comandos corresponden a la carpeta local completa, con recursos obtenidos legítimamente; no se ha validado una compilación desde esta copia reducida:

```sh
npm ci
npm start
npm run build:mac
```

No se reinstalaron dependencias ni se recompiló la aplicación en esta revisión. La configuración `identity: null` desactiva la firma de electron-builder.

## Procedencia y licencia

- Port base webOS: **CristianCodev / cristianco7 (webosflux)** — https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS
- Port de escritorio Windows: **Jeremy200045** — https://github.com/Jeremy200045/XuperTV-webOS-Desktop/tree/v1.0.0
- La versión `v1.0.0` del port de escritorio declara MIT en su [package.json](https://github.com/Jeremy200045/XuperTV-webOS-Desktop/blob/v1.0.0/data/resources/app/package.json). La declaración se verificó también en el manifiesto local.
- `LICENSE.upstream` y `THIRD_PARTY.upstream.md` conservan sin cambios los avisos originales del port webOS. Sus rutas se refieren a ese proyecto original. El código local contiene adaptaciones posteriores y no se afirma identidad completa con una revisión del port webOS.
- La licencia MIT del código no concede derechos sobre gráficos, fuente, marca ni catálogo. Esos recursos se mantienen fuera de esta copia. FFmpeg y las demás dependencias tienen sus propias condiciones; se conserva `service/ffmpeg-LICENSE.txt`.

## Instalador local

DMG localizado: `dist/XuperTV-3.1.97-arm64.dmg`, 143.439.552 bytes.

SHA-256: `f5f59a41b0f8d487119da135ce9d0192e704078f54f0ecbbf19a7869e7fa000a`.

No se publica el DMG: contiene recursos y dependencias cuya redistribución debe verificarse por separado. No hay una Release instalable. No hacer público este repositorio sin autorización.

## English

Experimental Electron adaptation for macOS Apple Silicon. This private repository contains source code and real screenshots of the complete local installation. Screenshots demonstrate catalog display and navigation only; video/audio playback has not been tested. Session data, third-party assets, catalog data, dependencies and installers are excluded. This reduced source snapshot is not a standalone installable distribution. Original webOS and desktop authors are credited above; third-party rights and binary distribution remain pending.

## Correcciones del reproductor y episodios — 3 de diciembre de 2026

- El modo fluido mantiene la duración total del episodio al adelantar y no la sustituye por la duración del fragmento recibido. J/L utiliza los mismos controles de ±10 segundos.
- El navegador de episodios calcula correctamente la siguiente página en series largas. El foco del ratón no desplaza automáticamente las filas de rangos, episodios o temporadas.
- Prueba local: `node tests/player-regressions.cjs`. Comprueba 500 episodios, límite de la última página, avance/retroceso nativo y por relay, y foco con ratón/teclado.
- Los dos scripts se actualizaron en la aplicación local desempaquetada, con copia previa de respaldo. El DMG original no se recompiló. La reproducción de un capítulo remoto completo no forma parte de estas pruebas.

## Ajustes de escritorio para macOS — 4 de diciembre de 2026

- El aviso automático de actualizaciones de webOS no aparece al iniciar la adaptación de macOS. La comprobación manual desde Ajustes se conserva.
- El buscador acepta escritura directa con el teclado físico en macOS y mantiene el teclado en pantalla para su uso con control remoto.
- La interfaz usa fondos grafito y acentos azules estilo macOS; los indicadores de error y de emisión en vivo conservan sus colores semánticos.
- Las capturas almacenadas se hicieron antes de este tema y aún muestran la paleta roja anterior.
- Las pantallas de proyecto, ayuda y acerca de apuntan al perfil público `https://github.com/Janierleal`. Se conserva el crédito del proyecto original webOS y se indica que el repositorio de esta adaptación sigue privado.
