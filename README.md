# Formulario ADSO + JSON Server

Proyecto React/Vite con la estructura original de componentes y hooks.

## Estructura importante
- `src/App.jsx` — componente principal.
- `src/components/FormularioContacto.jsx` — formulario.
- `src/components/ContactoCard.jsx` — tarjeta de contacto.
- `src/hook/useLocalStorage.js` — persistencia del tema.
- `src/services/contactosApi.js` — conexión con JSON Server (GET, POST y DELETE).
- `db.json` — datos de la API.

## Ejecutar
Terminal 1:
```bash
npm install
npm run server
```

Terminal 2:
```bash
npm run dev
```

API:
`http://localhost:3001/contactos`
