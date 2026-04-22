# Calculadora Entel Movil

Esta carpeta contiene una version web de la calculadora del archivo Excel `ENTEL OUT CALCULADORA MOVIL-15MAYO (3) (2).xlsx`, mas el modulo `Delivery`.

## Que hace

- Calcula primera boleta aproximada.
- Calcula valor de la 2° a la 6° boleta.
- Calcula valor desde la 7° boleta.
- Muestra detalle por linea.
- Incluye calculo y consulta de `Delivery`.
- Permite editar planes y reglas desde mantenimiento.

## Archivos importantes

- `index.html`: pantalla principal.
- `app.js`: logica de calculadora y delivery.
- `styles.css`: estilos.
- `delivery-data.js`: base cargada para consultas de delivery.
- `firebase-init.js`: inicializacion de Firebase para web y sincronizacion compartida.
- `netlify.toml`: configuracion lista para Netlify.

## Como abrirla localmente

Abre [index.html](C:\Users\ripley\Downloads\calculadora entel\index.html) en tu navegador.

## Publicar en GitHub

```powershell
git add .
git commit -m "Actualizacion"
git push
```

## Publicar en Netlify

1. Entra a [app.netlify.com](https://app.netlify.com/).
2. Elige `Add new site` > `Import an existing project`.
3. Conecta tu repositorio de GitHub.
4. Usa esta configuracion:
   - `Build command`: dejar vacio
   - `Publish directory`: `.`
5. Publica el sitio.

## Firebase

- Ya quedo integrado `Firebase Analytics` en `firebase-init.js`.
- Ya quedo preparada la sincronizacion en tiempo real con `Cloud Firestore`.
- Solo se activa cuando la app esta publicada en web.
- Cuando abras el archivo localmente con `file://`, no intentara iniciar Analytics.
- Para que la sincronizacion funcione en Netlify debes entrar a Firebase Console y habilitar `Cloud Firestore`.

## Notas

- La configuracion editada se guarda en el navegador con `localStorage`.
- En `Clientes`, la primera boleta proporcional toma solo las lineas adicionales, igual que en la planilla.
- `netlify.toml` ya esta listo para que el sitio cargue correctamente desde Netlify.
