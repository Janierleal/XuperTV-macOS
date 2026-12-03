# XuperTV-macOS

Adaptación experimental de escritorio para macOS Apple Silicon (ARM64), basada en Electron. Versión declarada: 3.1.97.

## Estado

Repositorio **privado**: https://github.com/Janierleal/XuperTV-macOS. No se ha publicado el código ni el instalador. El primer commit contiene únicamente documentación y exclusiones; no es una distribución funcional del programa.

La carpeta local contiene una compilación `dist/XuperTV-3.1.97-arm64.dmg`. Su existencia no acredita autorización de distribución, firma, notarización ni funcionamiento. La configuración actual desactiva la firma de electron-builder (`identity: null`).

## Desarrollo local

Se requiere macOS Apple Silicon y Node.js con npm para ARM64. Con el proyecto completo y una vez revisados sus servicios y credenciales:

```sh
npm ci
npm start
npm run build:mac
```

La salida de compilación está en `dist/`. `node_modules/`, `dist/`, instaladores, archivos de entorno y claves se excluyen del control de versiones. No se reinstalaron dependencias ni se ejecutó la aplicación durante esta preparación.

## Estructura local

- `main.js`, `preload.js`: proceso principal y puente Electron.
- `desktop-dlna.js`: integración DLNA.
- `service/`: servicios de red y reproducción.
- `ui/`: interfaz y recursos.
- `build/`: recursos de empaquetado.

## Procedencia y atribución

El código local conserva referencias al port de **CristianCodev / cristianco7 (webosflux)**: https://github.com/cristianco7/XUPER-HYDRA-PORT-WEBOS. Se mantienen los créditos existentes de la interfaz.

`LICENSE.upstream` y `THIRD_PARTY.upstream.md` son copias sin modificaciones de los avisos del proyecto original, consultados el 2 de diciembre de 2026. Sus rutas describen el proyecto webOS original, no esta adaptación macOS. No se ha comprobado la equivalencia exacta de todos los archivos locales con una revisión original.

La declaración MIT de `package.json` no cubre automáticamente toda esta carpeta. La licencia original excluye recursos gráficos, marca y contenido audiovisual. La licencia GPL de FFmpeg permanece en `service/ffmpeg-LICENSE.txt`; las obligaciones correspondientes al binario de macOS deben verificarse por separado. No se asigna una nueva licencia global.

## Antes de subir código o distribuir el DMG

1. Resolver el token incrustado en `service/magis.js` y revisar los datos de `service/seeds-fallback.json`; ambos quedan fuera de Git provisionalmente. No se han probado credenciales contra ningún servicio.
2. Confirmar derechos de los gráficos, logos, fuente y datos de catálogo, o sustituirlos por material autorizado.
3. Verificar la procedencia del código de escritorio y las obligaciones de todas las dependencias incluidas en el instalador.
4. Mantener `Janierleal/XuperTV-macOS` privado y subir únicamente archivos aprobados. El repositorio se creó mediante la sesión del navegador; la documentación se sincroniza mediante la integración de GitHub.

La revisión de secretos fue estática y orientativa; no equivale a una auditoría completa. No publicar el repositorio ni crear Releases sin resolver estos puntos y contar con autorización.

## English

Experimental Electron adaptation for macOS Apple Silicon. This initial local commit contains documentation only. Original webOS attribution and license notices are preserved. Source upload and binary distribution remain pending credential review, third-party rights verification . Keep the repository private.
