# 🏘️ API de Búsqueda de Inmuebles - Mercado Libre Argentina

Sistema para detectar y analizar oportunidades inmobiliarias en Mercado Libre, ZonaProp y Argenprop.

**Fase 1:** Mercado Libre (ACTIVA)

---

## ✨ Características

✅ **Buscar en múltiples barrios** - CABA y alrededores  
✅ **Filtros disponibles** - Tipo propiedad, operación, precio  
✅ **Cálculo automático de m²** - Extrae superficie total  
✅ **Análisis de precio/m²** - Detecta oportunidades  
✅ **Ordenamiento flexible** - Por fecha, precio, valor m²  

---

## 🚀 Instalación Rápida (3 pasos)

### Paso 1: Descargar e instalar Node.js
- Ve a: https://nodejs.org/
- Descarga versión **LTS**
- Instala (acepta todos los pasos)
- **Reinicia tu PC**

### Paso 2: Extraer archivos
1. Descomprime la carpeta descargada en un lugar fácil (ejemplo: `Documentos`)
2. Abre PowerShell/Terminal en esa carpeta
3. Ejecuta:
```bash
npm install
```
(Espera 2-3 minutos)

### Paso 3: Ejecutar la API
```bash
npm start
```

**¡Listo!** La API estará corriendo en:
```
http://localhost:3000
```

---

## 📡 Endpoints Disponibles

### 1️⃣ Ver lista de barrios
```
GET http://localhost:3000/api/barrios
```

**Respuesta:**
```json
{
  "total": 10,
  "barrios": [
    { "id": "...", "nombre": "PALERMO", "nombre_key": "palermo" },
    { "id": "...", "nombre": "RECOLETA", "nombre_key": "recoleta" }
  ]
}
```

---

### 2️⃣ Buscar inmuebles
```
GET http://localhost:3000/api/buscar?barrios=palermo,recoleta&ordenar=valor_m2_asc
```

**Parámetros:**
- `barrios` (REQUERIDO): nombres separados por coma
  - Ejemplo: `palermo,recoleta,san-telmo`
- `ordenar` (OPCIONAL): tipo de ordenamiento
  - `reciente` (default)
  - `precio_asc` / `precio_desc`
  - `valor_m2_asc` / `valor_m2_desc`

**Respuesta:**
```json
{
  "total": 45,
  "barrios_buscados": ["palermo", "recoleta"],
  "ordenamiento_actual": "valor_m2_asc",
  "resultados": [
    {
      "id": "MLA1234567890",
      "titulo": "Casa 3 ambientes Palermo",
      "precio": 450000,
      "moneda": "ARS",
      "precio_por_m2": 3750,
      "superficie_m2": 120,
      "ambientes": "3",
      "tipo_propiedad": "Casa",
      "operacion": "Venta",
      "barrio": "Buenos Aires",
      "thumbnail": "url_imagen",
      "link": "url_a_mercadolibre",
      "fecha_publicacion": "2024-06-15T10:30:00Z",
      "vendedor": "vendedor_username"
    }
  ]
}
```

---

### 3️⃣ Ver filtros disponibles
```
GET http://localhost:3000/api/filtros-disponibles
```

**Respuesta:**
```json
{
  "ordenamientos": [
    { "id": "reciente", "nombre": "Más Reciente", "default": true },
    { "id": "valor_m2_asc", "nombre": "Valor m² Menor a Mayor" }
  ],
  "operaciones": [
    { "id": "Venta", "nombre": "Venta" },
    { "id": "Alquiler", "nombre": "Alquiler" }
  ],
  "tipos_propiedad": ["Casa", "Departamento", "Oficina", "Local", "Terreno"]
}
```

---

### 4️⃣ Status de la API
```
GET http://localhost:3000/api/status
```

---

## 🔍 Ejemplos de Búsqueda

### Buscar casas en Palermo, ordenadas por mejor precio/m²
```
http://localhost:3000/api/buscar?barrios=palermo&ordenar=valor_m2_asc
```

### Buscar departamentos en Recoleta y Belgrano, más recientes
```
http://localhost:3000/api/buscar?barrios=recoleta,belgrano&ordenar=reciente
```

### Buscar en 5 barrios, ordenado por precio descendente
```
http://localhost:3000/api/buscar?barrios=palermo,recoleta,san-telmo,caballito,flores&ordenar=precio_desc
```

---

## 📋 Barrios Disponibles

- `palermo`
- `recoleta`
- `san-telmo`
- `belgrano`
- `caballito`
- `la-boca`
- `villa-crespo`
- `almagro`
- `flores`
- `floresta`

---

## 🔐 Credenciales Mercado Libre (Futuro)

Cuando quieras usar credenciales reales:

1. Ve a: https://developers.mercadolibre.com.ar/
2. Crea una aplicación
3. Obtén: **App ID** y **Client Secret**
4. Abre `.env` y reemplaza:
```
MLA_APP_ID=tu_app_id
MLA_CLIENT_SECRET=tu_client_secret
```
5. Reinicia: `npm start`

---

## 🛠️ Desarrollo

Para usar con **nodemon** (reinicia automáticamente cuando cambias código):

```bash
npm run dev
```

---

## 📂 Estructura de Archivos

```
proyecto-inmuebles/
├── index.js              # Servidor principal
├── package.json          # Dependencias
├── .env.example          # Variables de entorno (ejemplo)
└── README.md             # Este archivo
```

---

## 🚨 Problemas Comunes

### Error: "npm no se reconoce"
→ Reinstala Node.js y reinicia tu PC

### Error: "Puerto 3000 en uso"
→ Cambia en `index.js` la línea: `const PORT = 3001;`

### Error: "No se encuentra localhost:3000"
→ Asegúrate que ejecutaste `npm start` correctamente

### No encuentra resultados
→ Verifica que escribiste bien el nombre del barrio
→ Usa `/api/barrios` para ver la lista exacta

---

## 🔮 Próximas Fases

- **Fase 2:** Integración ZonaProp
- **Fase 3:** Integración Argenprop
- **Fase 4:** Dashboard web
- **Fase 5:** Alertas automáticas

---

## 📞 Soporte

Para problemas o sugerencias, contacta al desarrollador.

---

**¡Happy coding! 🚀**
