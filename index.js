const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// BARRIOS ACTUALIZADOS
const BARRIOS_CABA = {
  'palermo': 'TUxBQkJFTDkwNjNa',
  'recoleta': 'TUxBQkJFTDk4MDRa',
  'belgrano': 'TUxBQkJFTDU5NzNa',
  'caballito': 'TUxBQkNBQjM4MDda',
  'villa-crespo': 'TUxBQkJFTDkwNjNa',
  'almagro': 'TUxBQkFMTTMwNTBa',
  'nuñez': 'TUxBQk5VTjE0NDVa',
  'coghlan': 'TUxBQkNPRzQ3NzZa',
  'colegiales': 'TUxBQkNPTDM1NjBa',
  'villa-urquiza': 'TUxBQkJVUjI5NzNa',
  'villa-pueyrredon': 'TUxBQkJQVTMwNDBa',
  'villa-devoto': 'TUxBQkJERVY0NDY3a',
  'villa-del-parque': 'TUxBQkJEUDI5NjJa',
  'parque-chas': 'TUxBQlBDSDQyMDRa',
  'paternal': 'TUxBQlBBVDI5NzBa',
  'chacarita': 'TUxBQkNIQTI5NTBa',
  'olivos': 'TUxBQk9MSzI3MjBa',
  'villa-ortuzar': 'TUxBQkJPUjM3OTJa'
};

// ============================================
// DASHBOARD VISUAL CON TODOS LOS FILTROS
// ============================================
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>🏠 Sistema de Detección de Inmuebles</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f5f5;
          padding: 20px;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          border-radius: 10px;
          margin-bottom: 30px;
          text-align: center;
        }
        header h1 {
          font-size: 32px;
          margin-bottom: 10px;
        }
        .saved-searches {
          background: white;
          padding: 20px;
          border-radius: 10px;
          margin-bottom: 20px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .saved-searches h3 {
          margin-bottom: 15px;
          color: #333;
        }
        .search-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 15px;
        }
        .search-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s;
        }
        .search-btn:hover {
          background: #764ba2;
          transform: translateY(-2px);
        }
        .search-btn .delete {
          margin-left: 5px;
          cursor: pointer;
          font-weight: bold;
        }
        .save-search-input {
          display: flex;
          gap: 10px;
        }
        .save-search-input input {
          flex: 1;
          padding: 8px;
          border: 2px solid #ddd;
          border-radius: 5px;
          font-size: 13px;
        }
        .save-search-input button {
          background: #28a745;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 5px;
          cursor: pointer;
          font-size: 13px;
          font-weight: bold;
        }
        .save-search-input button:hover {
          background: #218838;
        }
        .filters {
          background: white;
          padding: 25px;
          border-radius: 10px;
          margin-bottom: 30px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .filter-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }
        label {
          font-weight: bold;
          color: #333;
          margin-bottom: 8px;
          display: block;
        }
        select, input {
          padding: 10px;
          border: 2px solid #ddd;
          border-radius: 5px;
          font-size: 14px;
          width: 100%;
        }
        select:focus, input:focus {
          outline: none;
          border-color: #667eea;
        }
        .checkboxes {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 10px;
        }
        .checkbox-item {
          display: flex;
          align-items: center;
        }
        .checkbox-item input {
          width: auto;
          margin-right: 8px;
        }
        .filter-group {
          margin-bottom: 20px;
        }
        .filter-group h3 {
          margin-bottom: 12px;
          color: #333;
          font-size: 14px;
        }
        .range-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 5px;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s;
        }
        button:hover {
          transform: translateY(-2px);
        }
        .results {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        .property-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .property-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 20px rgba(0,0,0,0.15);
        }
        .property-image {
          width: 100%;
          height: 200px;
          background: #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .property-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .property-info {
          padding: 15px;
        }
        .property-title {
          font-size: 16px;
          font-weight: bold;
          color: #333;
          margin-bottom: 10px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .price-section {
          background: #f0f0f0;
          padding: 12px;
          border-radius: 5px;
          margin-bottom: 10px;
        }
        .price {
          font-size: 20px;
          font-weight: bold;
          color: #667eea;
          margin-bottom: 5px;
        }
        .price-per-m2 {
          font-size: 14px;
          color: #764ba2;
          font-weight: bold;
        }
        .property-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 10px;
          font-size: 13px;
        }
        .detail {
          background: #f9f9f9;
          padding: 8px;
          border-radius: 3px;
        }
        .detail-label {
          color: #666;
          font-size: 11px;
          text-transform: uppercase;
        }
        .detail-value {
          color: #333;
          font-weight: bold;
          margin-top: 2px;
        }
        .property-link {
          display: inline-block;
          width: 100%;
          background: #667eea;
          color: white;
          text-align: center;
          padding: 10px;
          border-radius: 5px;
          text-decoration: none;
          font-weight: bold;
          transition: background 0.2s;
        }
        .property-link:hover {
          background: #764ba2;
        }
        .no-results {
          text-align: center;
          padding: 40px;
          color: #666;
          font-size: 18px;
        }
        .loading {
          text-align: center;
          padding: 40px;
          color: #667eea;
          font-size: 18px;
        }
        .results-header {
          margin-bottom: 20px;
        }
        .results-header h2 {
          color: #333;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <h1>🏠 Sistema de Detección de Inmuebles</h1>
          <p>Mercado Libre Argentina - CABA</p>
        </header>

        <!-- BÚSQUEDAS PREDEFINIDAS/GUARDADAS -->
        <div class="saved-searches">
          <h3>⭐ Búsquedas Predefinidas</h3>
          <div class="search-buttons" id="searchButtons"></div>
          <div class="save-search-input">
            <input type="text" id="searchName" placeholder="Ej: Deptos con cochera en Recoleta">
            <button onclick="saveSearch()">💾 Guardar Búsqueda Actual</button>
          </div>
        </div>

        <!-- FILTROS AVANZADOS -->
        <div class="filters">
          <h2 style="margin-bottom: 20px;">🔍 Filtros Avanzados</h2>
          
          <!-- BARRIOS -->
          <div class="filter-group">
            <h3>📍 Barrios (selecciona uno o más):</h3>
            <div class="checkboxes" id="barrios"></div>
          </div>

          <!-- TIPO DE PROPIEDAD Y COCHERA -->
          <div class="filter-row">
            <div>
              <label for="tipo">Tipo de Propiedad:</label>
              <select id="tipo">
                <option value="">Todos</option>
                <option value="Casa">Casa</option>
                <option value="Departamento">Departamento</option>
                <option value="PH">PH</option>
                <option value="Edificio">Edificio</option>
                <option value="Oficina">Oficina</option>
                <option value="Local">Local</option>
                <option value="Terreno">Terreno</option>
                <option value="Cochera">Cochera</option>
              </select>
            </div>

            <div>
              <label for="cochera">Cochera:</label>
              <select id="cochera">
                <option value="">Todas</option>
                <option value="con">Con cochera</option>
                <option value="sin">Sin cochera</option>
              </select>
            </div>

            <!-- ORDENAMIENTO -->
            <div>
              <label for="ordenar">Ordenar por:</label>
              <select id="ordenar">
                <option value="reciente">Más Reciente</option>
                <option value="precio_asc">Precio ↑ (Menor a Mayor)</option>
                <option value="precio_desc">Precio ↓ (Mayor a Menor)</option>
                <option value="valor_m2_asc">💰 Mejor Precio/m²</option>
                <option value="valor_m2_desc">Peor Precio/m²</option>
              </select>
            </div>
          </div>

          <!-- PRECIO -->
          <div class="filter-group">
            <h3>💰 Rango de Precio:</h3>
            <div class="range-inputs">
              <div>
                <label for="precioMin">Desde:</label>
                <input type="number" id="precioMin" placeholder="$100.000" value="0">
              </div>
              <div>
                <label for="precioMax">Hasta:</label>
                <input type="number" id="precioMax" placeholder="$10.000.000" value="999999999">
              </div>
            </div>
          </div>

          <!-- METROS CUADRADOS -->
          <div class="filter-group">
            <h3>📐 Rango de Metros Cuadrados:</h3>
            <div class="range-inputs">
              <div>
                <label for="m2Min">Desde m²:</label>
                <input type="number" id="m2Min" placeholder="20" value="0">
              </div>
              <div>
                <label for="m2Max">Hasta m²:</label>
                <input type="number" id="m2Max" placeholder="500" value="99999">
              </div>
            </div>
          </div>

          <button onclick="buscar()" style="width: 100%; margin-top: 10px;">🔍 Buscar Inmuebles</button>
        </div>

        <div id="resultados"></div>
      </div>

      <script>
        // Llenar checkboxes de barrios
        const barrios = {
          'palermo': 'Palermo',
          'recoleta': 'Recoleta',
          'belgrano': 'Belgrano',
          'caballito': 'Caballito',
          'villa-crespo': 'Villa Crespo',
          'almagro': 'Almagro',
          'nuñez': 'Nuñez',
          'coghlan': 'Coghlan',
          'colegiales': 'Colegiales',
          'villa-urquiza': 'Villa Urquiza',
          'villa-pueyrredon': 'Villa Pueyrredon',
          'villa-devoto': 'Villa Devoto',
          'villa-del-parque': 'Villa del Parque',
          'parque-chas': 'Parque Chas',
          'paternal': 'Paternal',
          'chacarita': 'Chacarita',
          'olivos': 'Olivos',
          'villa-ortuzar': 'Villa Ortuzar'
        };

        const barriosContainer = document.getElementById('barrios');
        Object.entries(barrios).forEach(([key, nombre]) => {
          const div = document.createElement('div');
          div.className = 'checkbox-item';
          div.innerHTML = \`
            <input type="checkbox" id="\${key}" name="barrio" value="\${key}">
            <label for="\${key}">\${nombre}</label>
          \`;
          barriosContainer.appendChild(div);
        });

        // CARGAR BÚSQUEDAS GUARDADAS
        function loadSavedSearches() {
          const saved = JSON.parse(localStorage.getItem('savedSearches')) || [];
          const container = document.getElementById('searchButtons');
          container.innerHTML = '';

          saved.forEach((search, index) => {
            const btn = document.createElement('button');
            btn.className = 'search-btn';
            btn.innerHTML = \`\${search.name} <span class="delete" onclick="deleteSearch(\${index}, event)">✕</span>\`;
            btn.onclick = () => loadSearch(search);
            container.appendChild(btn);
          });
        }

        // GUARDAR BÚSQUEDA ACTUAL
        function saveSearch() {
          const name = document.getElementById('searchName').value.trim();
          if (!name) {
            alert('Ingresa un nombre para la búsqueda');
            return;
          }

          const search = {
            name: name,
            barrios: Array.from(document.querySelectorAll('input[name="barrio"]:checked')).map(cb => cb.value),
            tipo: document.getElementById('tipo').value,
            cochera: document.getElementById('cochera').value,
            ordenar: document.getElementById('ordenar').value,
            precioMin: document.getElementById('precioMin').value,
            precioMax: document.getElementById('precioMax').value,
            m2Min: document.getElementById('m2Min').value,
            m2Max: document.getElementById('m2Max').value
          };

          const saved = JSON.parse(localStorage.getItem('savedSearches')) || [];
          saved.push(search);
          localStorage.setItem('savedSearches', JSON.stringify(saved));
          
          document.getElementById('searchName').value = '';
          loadSavedSearches();
          alert('✅ Búsqueda guardada: ' + name);
        }

        // CARGAR BÚSQUEDA GUARDADA
        function loadSearch(search) {
          // Desmarcar todos los barrios
          document.querySelectorAll('input[name="barrio"]').forEach(cb => cb.checked = false);
          
          // Marcar los barrios de la búsqueda guardada
          search.barrios.forEach(barrio => {
            const cb = document.getElementById(barrio);
            if (cb) cb.checked = true;
          });

          // Cargar otros filtros
          document.getElementById('tipo').value = search.tipo;
          document.getElementById('cochera').value = search.cochera;
          document.getElementById('ordenar').value = search.ordenar;
          document.getElementById('precioMin').value = search.precioMin;
          document.getElementById('precioMax').value = search.precioMax;
          document.getElementById('m2Min').value = search.m2Min;
          document.getElementById('m2Max').value = search.m2Max;

          // Ejecutar búsqueda
          buscar();
        }

        // ELIMINAR BÚSQUEDA GUARDADA
        function deleteSearch(index, event) {
          event.stopPropagation();
          if (confirm('¿Eliminar esta búsqueda?')) {
            const saved = JSON.parse(localStorage.getItem('savedSearches')) || [];
            saved.splice(index, 1);
            localStorage.setItem('savedSearches', JSON.stringify(saved));
            loadSavedSearches();
          }
        }

        // BÚSQUEDA
        async function buscar() {
          const barriosSeleccionados = Array.from(document.querySelectorAll('input[name="barrio"]:checked'))
            .map(cb => cb.value)
            .join(',');

          if (!barriosSeleccionados) {
            alert('Selecciona al menos un barrio');
            return;
          }

          const ordenar = document.getElementById('ordenar').value;
          const tipo = document.getElementById('tipo').value;
          const cochera = document.getElementById('cochera').value;
          const precioMin = document.getElementById('precioMin').value || 0;
          const precioMax = document.getElementById('precioMax').value || 999999999;
          const m2Min = document.getElementById('m2Min').value || 0;
          const m2Max = document.getElementById('m2Max').value || 99999;

          const resultadosDiv = document.getElementById('resultados');
          resultadosDiv.innerHTML = '<div class="loading">⏳ Buscando inmuebles...</div>';

          try {
            const url = \`/api/buscar?barrios=\${barriosSeleccionados}&ordenar=\${ordenar}&tipo=\${tipo}&cochera=\${cochera}&precioMin=\${precioMin}&precioMax=\${precioMax}&m2Min=\${m2Min}&m2Max=\${m2Max}\`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
              resultadosDiv.innerHTML = \`<div class="no-results">❌ \${data.error}</div>\`;
              return;
            }

            if (data.resultados.length === 0) {
              resultadosDiv.innerHTML = '<div class="no-results">❌ No se encontraron resultados con esos filtros</div>';
              return;
            }

            let html = \`<div class="results-header"><h2>📊 Resultados: \${data.total} inmuebles encontrados</h2></div><div class="results">\`;

            data.resultados.forEach(prop => {
              const precio = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(prop.precio);
              const precioM2 = prop.precio_por_m2 ? new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(prop.precio_por_m2) : 'N/A';
              
              // Mostrar cocheras
              let cocherasText = 'Sin cochera';
              if (prop.cocheras && prop.cocheras > 0) {
                cocherasText = \`🚗 \${prop.cocheras} cochera\${prop.cocheras > 1 ? 's' : ''}\`;
              }
              
              html += \`
                <div class="property-card">
                  <div class="property-image">
                    <img src="\${prop.thumbnail}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23ddd%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E'" alt="Inmueble">
                  </div>
                  <div class="property-info">
                    <div class="property-title">\${prop.titulo}</div>
                    <div class="price-section">
                      <div class="price">\${precio}</div>
                      <div class="price-per-m2">💰 \${precioM2}/m²</div>
                    </div>
                    <div class="property-details">
                      <div class="detail">
                        <div class="detail-label">M² TOTAL</div>
                        <div class="detail-value">\${prop.superficie_m2 || 'N/A'}</div>
                      </div>
                      <div class="detail">
                        <div class="detail-label">AMBIENTES</div>
                        <div class="detail-value">\${prop.ambientes || 'N/A'}</div>
                      </div>
                      <div class="detail">
                        <div class="detail-label">TIPO</div>
                        <div class="detail-value">\${prop.tipo_propiedad || 'N/A'}</div>
                      </div>
                      <div class="detail">
                        <div class="detail-label">COCHERA</div>
                        <div class="detail-value">\${cocherasText}</div>
                      </div>
                    </div>
                    <a href="\${prop.link}" target="_blank" class="property-link">Ver en Mercado Libre →</a>
                  </div>
                </div>
              \`;
            });

            html += '</div>';
            resultadosDiv.innerHTML = html;
          } catch (error) {
            resultadosDiv.innerHTML = \`<div class="no-results">❌ Error: \${error.message}</div>\`;
          }
        }

        // CARGAR BÚSQUEDAS AL INICIAR
        loadSavedSearches();
      </script>
    </body>
    </html>
  `);
});

// ============================================
// API ENDPOINTS
// ============================================
app.get('/api/buscar', async (req, res) => {
  try {
    const { barrios, ordenar, tipo, cochera, precioMin, precioMax, m2Min, m2Max } = req.query;
    
    if (!barrios) {
      return res.status(400).json({
        error: 'Parámetro "barrios" requerido'
      });
    }

    const barriosArray = barrios.split(',').map(b => b.trim().toLowerCase());
    const neighborhoodIds = barriosArray
      .filter(b => BARRIOS_CABA[b])
      .map(b => BARRIOS_CABA[b]);

    if (neighborhoodIds.length === 0) {
      return res.status(400).json({
        error: 'Barrios no válidos'
      });
    }

    let mlUrl = `https://api.mercadolibre.com/sites/MLA/search?category=MLA1459`;
    
    neighborhoodIds.forEach(id => {
      mlUrl += `&neighborhood=${id}`;
    });

    mlUrl += `&limit=50&offset=0`;

    const response = await fetch(mlUrl);
    const mlData = await response.json();

    if (!mlData.results) {
      return res.status(404).json({
        error: 'No se encontraron resultados'
      });
    }

    const pMin = parseFloat(precioMin) || 0;
    const pMax = parseFloat(precioMax) || 999999999;
    const m2Mín = parseFloat(m2Min) || 0;
    const m2Máx = parseFloat(m2Max) || 99999;

    let resultados = mlData.results.map(item => {
      let m2_total = null;
      let ambientes = null;
      let tipo_propiedad = null;
      let cocheras = null;

      if (item.attributes) {
        const attrM2 = item.attributes.find(a => a.id && a.id.includes('MTRS'));
        const attrAmbientes = item.attributes.find(a => a.id && a.id.includes('AMBQTY'));
        const attrTipo = item.attributes.find(a => a.id && a.id.includes('INMUEBLE'));
        const attrCochera = item.attributes.find(a => a.id && (a.id.includes('PARK') || a.id.includes('GARA')));

        if (attrM2) m2_total = parseFloat(attrM2.value_name);
        if (attrAmbientes) ambientes = attrAmbientes.value_name;
        if (attrTipo) tipo_propiedad = attrTipo.value_name;
        if (attrCochera) cocheras = parseInt(attrCochera.value_name) || (attrCochera.value_name ? 1 : 0);
      }

      let precio_m2 = null;
      if (m2_total && item.price) {
        precio_m2 = Math.round(item.price / m2_total);
      }

      return {
        id: item.id,
        titulo: item.title,
        precio: item.price,
        moneda: item.currency_id,
        precio_por_m2: precio_m2,
        superficie_m2: m2_total,
        ambientes: ambientes,
        tipo_propiedad: tipo_propiedad,
        cocheras: cocheras,
        barrio: item.address?.state_name || 'No especificado',
        thumbnail: item.thumbnail,
        link: item.permalink,
        fecha_publicacion: item.start_time,
        vendedor: item.seller?.nickname || 'Particular'
      };
    });

    // APLICAR FILTROS
    resultados = resultados.filter(prop => {
      // Filtro de precio
      if (prop.precio < pMin || prop.precio > pMax) return false;
      
      // Filtro de m²
      if (prop.superficie_m2 && (prop.superficie_m2 < m2Mín || prop.superficie_m2 > m2Máx)) return false;
      
      // Filtro de tipo
      if (tipo && prop.tipo_propiedad && !prop.tipo_propiedad.toLowerCase().includes(tipo.toLowerCase())) {
        return false;
      }

      // Filtro de cochera
      if (cochera === 'con') {
        if (!prop.cocheras || prop.cocheras === 0) return false;
      } else if (cochera === 'sin') {
        if (prop.cocheras && prop.cocheras > 0) return false;
      }
      
      return true;
    });

    // ORDENAMIENTO
    const sortType = ordenar || 'reciente';
    let resultadosOrdenados = resultados;

    switch(sortType.toLowerCase()) {
      case 'reciente':
        resultadosOrdenados.sort((a, b) => new Date(b.fecha_publicacion) - new Date(a.fecha_publicacion));
        break;
      case 'precio_asc':
        resultadosOrdenados.sort((a, b) => a.precio - b.precio);
        break;
      case 'precio_desc':
        resultadosOrdenados.sort((a, b) => b.precio - a.precio);
        break;
      case 'valor_m2_asc':
        resultadosOrdenados.sort((a, b) => {
          const aVal = a.precio_por_m2 || 999999999;
          const bVal = b.precio_por_m2 || 999999999;
          return aVal - bVal;
        });
        break;
      case 'valor_m2_desc':
        resultadosOrdenados.sort((a, b) => {
          const aVal = a.precio_por_m2 || 0;
          const bVal = b.precio_por_m2 || 0;
          return bVal - aVal;
        });
        break;
      default:
        resultadosOrdenados.sort((a, b) => new Date(b.fecha_publicacion) - new Date(a.fecha_publicacion));
    }

    res.json({
      total: resultadosOrdenados.length,
      barrios_buscados: barriosArray,
      filtros_aplicados: {
        tipo: tipo || 'Todos',
        cochera: cochera || 'Todas',
        precioMin: pMin,
        precioMax: pMax,
        m2Min: m2Mín,
        m2Max: m2Máx
      },
      ordenamiento_actual: sortType,
      resultados: resultadosOrdenados
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error en la búsqueda',
      detalle: error.message
    });
  }
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'OK',
    version: '6.0.0 - FINAL',
    descripcion: 'Sistema COMPLETO: barrios, tipos, precio, m², cocheras, búsquedas guardables'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`✨ SISTEMA FINAL LISTO PARA PRODUCCIÓN`);
});

module.exports = app;
