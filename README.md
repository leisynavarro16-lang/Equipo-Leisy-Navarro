# Calculadora Entel Móvil

Esta carpeta contiene una versión web de la calculadora del archivo Excel `ENTEL OUT CALCULADORA MOVIL-15MAYO (3) (2).xlsx`, más el módulo `Delivery`.

## Qué hace

- Calcula primera boleta aproximada.
- Calcula valor de la 2° a la 6° boleta.
- Calcula valor desde la 7° boleta.
- Muestra detalle por línea.
- Incluye cálculo y consulta de `Delivery`.
- Permite editar planes y reglas desde mantenimiento.

## Archivos importantes

- `index.html`: pantalla principal.
- `app.js`: lógica de calculadora y delivery.
- `styles.css`: estilos.
- `delivery-data.js`: base cargada para consultas de delivery.
- `firebase-init.js`: inicialización de Firebase Analytics para versión web.
- `netlify.toml`: configuración lista para Netlify.

## Cómo abrirla localmente

Abre [index.html](C:\Users\ripley\Downloads\calculadora entel\index.html) en tu navegador.

## Publicar en GitHub

1. Crea un repositorio nuevo en GitHub.
2. En esta carpeta ejecuta:

```powershell
git init
git add .
git commit -m "Primera versión calculadora Entel"
git branch -M main
git remote add origin TU_URL_DEL_REPOSITORIO
git push -u origin main
```

## Publicar en Netlify

1. Entra a [app.netlify.com](https://app.netlify.com/).
2. Elige `Add new site` > `Import an existing project`.
3. Conecta tu repositorio de GitHub.
4. Usa esta configuración:
   - `Build command`: dejar vacío
   - `Publish directory`: `.`
5. Publica el sitio.

## Firebase

- Ya quedó integrado `Firebase Analytics` en `firebase-init.js`.
- Solo se activa cuando la app está publicada en web.
- Cuando abras el archivo localmente con `file://`, no intentará iniciar Analytics.

## Notas

- La configuración editada se guarda en el navegador con `localStorage`.
- En `Clientes`, la primera boleta proporcional toma solo las líneas adicionales, igual que en la planilla.
- `netlify.toml` ya está listo para que el sitio cargue correctamente desde Netlify.
