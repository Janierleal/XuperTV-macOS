# XuperTV-macOS

Adaptación experimental de XuperTV 3.1.97 para macOS Apple Silicon (ARM64), basada en Electron.

## Identidad visual actual

![Logo de XuperTV para macOS](docs/screenshots/xupertv-macos-logo.png)

La interfaz actual usa un tema grafito con acentos azules, navegación lateral y controles de reproducción adaptados a macOS. Incluye historial, selección de episodios y un control de omisión de opening cuando hay tiempos disponibles para ese anime y episodio.

Las capturas anteriores del catálogo se retiraron porque mostraban carátulas de terceros y una versión visual desactualizada.

## Contenido y límites de esta copia

Repositorio **privado**, con código de escritorio, servicios, interfaz HTML/CSS/JS, manifiestos, archivo de dependencias y documentación. Conserva los avisos y créditos existentes.

No es todavía un paquete autónomo listo para instalar: faltan recursos gráficos y datos de catálogo cuyos permisos de redistribución no se han confirmado.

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

## Instalar en este Mac

El instalador ARM64 que ya se generó en este Mac está en `dist/XuperTV para macOS-3.1.97-arm64.dmg` (139 MB). Para instalarlo:

1. En Finder, abre ese archivo `.dmg`.
2. En la ventana que aparece, arrastra **XuperTV para macOS** a **Applications/Aplicaciones**.
3. Cuando termine la copia, expulsa **XuperTV para macOS 3.1.97-arm64** desde Finder.
4. Abre **Aplicaciones** y ejecuta **XuperTV para macOS**.

El ZIP de GitHub contiene el código fuente: no incluye `dist/` ni el instalador. La copia fuente de este repositorio tampoco es autónoma; faltan recursos y datos de catálogo que se excluyeron porque no se confirmó su permiso de redistribución. Por eso no hay todavía un DMG descargable desde GitHub.

El DMG local incluye FFmpeg y recursos gráficos de terceros, y esta compilación no está firmada ni notarizada. Antes de ofrecerla a otras personas hay que verificar los derechos de todos los recursos incluidos y preparar una distribución firmada con sus avisos de licencia. El repositorio permanece privado.

## English

Experimental Electron adaptation for macOS Apple Silicon. This private repository contains source code and the current XuperTV macOS logo. Outdated catalog screenshots were removed because they included third-party artwork. The local installer is in `dist/XuperTV para macOS-3.1.97-arm64.dmg`; GitHub's ZIP is source only and is not installable. The DMG is not published while third-party asset rights and binary distribution remain pending. Original webOS and desktop authors are credited above.

## Correcciones del reproductor y episodios — 3 de diciembre de 2026

- El modo fluido mantiene la duración total del episodio al adelantar y no la sustituye por la duración del fragmento recibido. J/L utiliza los mismos controles de ±10 segundos.
- El navegador de episodios calcula correctamente la siguiente página en series largas. El foco del ratón no desplaza automáticamente las filas de rangos, episodios o temporadas.
- Prueba local: `node tests/player-regressions.cjs`. Comprueba 500 episodios, límite de la última página, avance/retroceso nativo y por relay, y foco con ratón/teclado.
- Los dos scripts se actualizaron en la aplicación local desempaquetada, con copia previa de respaldo. El DMG original no se recompiló. La reproducción de un capítulo remoto completo no forma parte de estas pruebas.

## Ajustes de escritorio para macOS — 4 de diciembre de 2026

- El aviso automático de actualizaciones de webOS no aparece al iniciar la adaptación de macOS. La comprobación manual desde Ajustes se conserva.
- El buscador acepta escritura directa con el teclado físico en macOS y mantiene el teclado en pantalla para su uso con control remoto.
- La interfaz usa fondos grafito y acentos azules estilo macOS; los indicadores de error y de emisión en vivo conservan sus colores semánticos.
- Las pantallas de proyecto, ayuda y acerca de apuntan al perfil público `https://github.com/Janierleal`. Se conserva el crédito del proyecto original webOS y se indica que el repositorio de esta adaptación sigue privado.
