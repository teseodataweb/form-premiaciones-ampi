/**
 * PREMIACIONES AMPI RIVIERA NAYARIT 2025
 * Google Apps Script para manejar votaciones en 3 fases
 *
 * CONFIGURACIÓN INICIAL:
 * 1. Crea un nuevo Google Spreadsheet
 * 2. Ve a Extensiones > Apps Script
 * 3. Copia este código en Code.gs
 * 4. Guarda y despliega como Web App
 * 5. Permisos: "Ejecutar como: Yo" y "Acceso: Cualquiera"
 * 6. Copia la URL del Web App y actualízala en index.html línea 803
 */

// ============================================
// CONFIGURACIÓN
// ============================================

const CONFIG = {
  SHEET_NAMES: {
    FASE1: 'Votaciones Fase 1',
    FASE2: 'Votaciones Fase 2',
    FASE3: 'Votaciones Fase 3',
    RESULTADOS_FASE1: 'Resultados Fase 1',
    RESULTADOS_FASE2: 'Resultados Fase 2',
    GANADORES: 'Ganadores Finales',
    LOG: 'Log de Actividad'
  },

  CATEGORIAS: [
    'Biblioteca Inmobiliaria',
    'RP de la Bahía',
    'Influencer del Ramo',
    'Team Player del Año',
    'Reloj Inglés',
    'Más Fashion',
    'Miss Simpatía',
    'El más Guapo',
    'La más Guapa',
    'Revelación del Año'
  ],

  FASE_ACTUAL: 1, // Cambiar manualmente según la fase activa

  PREVENT_DUPLICATES: true, // Validar email y teléfono únicos
};

// ============================================
// ENDPOINT PRINCIPAL - Recibe POST del formulario
// ============================================

function doPost(e) {
  try {
    const params = e.parameter;

    // Log de la solicitud
    logActivity('POST recibido', JSON.stringify(params));

    // Validar datos requeridos
    if (!params.name || !params.email || !params.phone || !params.agency) {
      return createResponse(false, 'Faltan datos obligatorios');
    }

    // Validar fase
    const fase = parseInt(params.fase || '1');
    if (![1, 2, 3].includes(fase)) {
      return createResponse(false, 'Fase inválida');
    }

    // Verificar duplicados
    if (CONFIG.PREVENT_DUPLICATES) {
      const isDuplicate = checkDuplicate(params.email, params.phone, fase);
      if (isDuplicate) {
        return createResponse(false, 'Ya has votado anteriormente con este email o teléfono');
      }
    }

    // Guardar votación
    const saved = saveVotation(params, fase);

    if (saved) {
      logActivity('Votación guardada', `${params.name} - Fase ${fase}`);
      return createResponse(true, 'Votación registrada exitosamente');
    } else {
      return createResponse(false, 'Error al guardar la votación');
    }

  } catch (error) {
    logActivity('ERROR', error.toString());
    return createResponse(false, 'Error en el servidor: ' + error.toString());
  }
}

// ============================================
// ENDPOINT GET - Para pruebas
// ============================================

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'OK',
      message: 'API Premiaciones AMPI 2025 activa',
      fase_actual: CONFIG.FASE_ACTUAL,
      timestamp: new Date().toISOString()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

// ============================================
// GUARDAR VOTACIÓN
// ============================================

function saveVotation(params, fase) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = fase === 1 ? CONFIG.SHEET_NAMES.FASE1 :
                      fase === 2 ? CONFIG.SHEET_NAMES.FASE2 :
                      CONFIG.SHEET_NAMES.FASE3;

    let sheet = ss.getSheetByName(sheetName);

    // Crear hoja si no existe
    if (!sheet) {
      sheet = createVotationSheet(ss, sheetName, fase);
    }

    // Preparar fila de datos
    const timestamp = new Date();
    const row = [
      timestamp,
      params.name || '',
      params.agency || '',
      params.email || '',
      params.phone || '',
      params.cat1_biblioteca || '',
      params.cat2_rp || '',
      params.cat3_influencer || '',
      params.cat4_teamplayer || '',
      params.cat5_reloj || '',
      params.cat6_fashion || '',
      params.cat7_simpatia || '',
      params.cat8_guapo || '',
      params.cat9_guapa || '',
      params.cat10_revelacion || '',
      fase
    ];

    // Agregar fila
    sheet.appendRow(row);

    return true;

  } catch (error) {
    logActivity('ERROR saveVotation', error.toString());
    return false;
  }
}

// ============================================
// VERIFICAR DUPLICADOS
// ============================================

function checkDuplicate(email, phone, fase) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = fase === 1 ? CONFIG.SHEET_NAMES.FASE1 :
                      fase === 2 ? CONFIG.SHEET_NAMES.FASE2 :
                      CONFIG.SHEET_NAMES.FASE3;

    const sheet = ss.getSheetByName(sheetName);

    if (!sheet) return false; // Si no existe la hoja, no hay duplicados

    const data = sheet.getDataRange().getValues();

    // Saltar header (fila 1)
    for (let i = 1; i < data.length; i++) {
      const rowEmail = data[i][3]; // Columna D (email)
      const rowPhone = data[i][4]; // Columna E (phone)

      if (rowEmail === email || rowPhone === phone) {
        return true; // Duplicado encontrado
      }
    }

    return false; // No hay duplicados

  } catch (error) {
    logActivity('ERROR checkDuplicate', error.toString());
    return false;
  }
}

// ============================================
// CREAR HOJA DE VOTACIÓN
// ============================================

function createVotationSheet(ss, sheetName, fase) {
  const sheet = ss.insertSheet(sheetName);

  // Headers
  const headers = [
    'Timestamp',
    'Nombre',
    'Agencia',
    'Email',
    'Teléfono',
    'Cat 1: Biblioteca Inmobiliaria',
    'Cat 2: RP de la Bahía',
    'Cat 3: Influencer del Ramo',
    'Cat 4: Team Player del Año',
    'Cat 5: Reloj Inglés',
    'Cat 6: Más Fashion',
    'Cat 7: Miss Simpatía',
    'Cat 8: El más Guapo',
    'Cat 9: La más Guapa',
    'Cat 10: Revelación del Año',
    'Fase'
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Formato de headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#6B46C1'); // Color purple
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  headerRange.setHorizontalAlignment('center');

  // Freeze header row
  sheet.setFrozenRows(1);

  // Auto-resize columns
  for (let i = 1; i <= headers.length; i++) {
    sheet.autoResizeColumn(i);
  }

  logActivity('Sheet creada', sheetName);

  return sheet;
}

// ============================================
// LOG DE ACTIVIDAD
// ============================================

function logActivity(action, details) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let logSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.LOG);

    if (!logSheet) {
      logSheet = ss.insertSheet(CONFIG.SHEET_NAMES.LOG);
      logSheet.appendRow(['Timestamp', 'Acción', 'Detalles']);
      logSheet.getRange(1, 1, 1, 3).setBackground('#002147').setFontColor('#FFFFFF').setFontWeight('bold');
    }

    logSheet.appendRow([new Date(), action, details]);

  } catch (error) {
    console.error('Error en log:', error);
  }
}

// ============================================
// RESPUESTA JSON
// ============================================

function createResponse(success, message, data = {}) {
  const response = {
    success: success,
    message: message,
    data: data,
    timestamp: new Date().toISOString()
  };

  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================
// FUNCIÓN AUXILIAR: Inicializar Sheets
// ============================================

function initializeSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Crear hojas de votación
  createVotationSheet(ss, CONFIG.SHEET_NAMES.FASE1, 1);
  createVotationSheet(ss, CONFIG.SHEET_NAMES.FASE2, 2);
  createVotationSheet(ss, CONFIG.SHEET_NAMES.FASE3, 3);

  logActivity('Inicialización', 'Sheets creadas exitosamente');

  SpreadsheetApp.getUi().alert('Sheets inicializadas correctamente');
}

// ============================================
// MENÚ PERSONALIZADO
// ============================================

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('⭐ Premiaciones AMPI')
    .addItem('🔧 Inicializar Sheets', 'initializeSheets')
    .addSeparator()
    .addItem('📊 Analizar Resultados Fase 1', 'analyzePhase1')
    .addItem('📊 Analizar Resultados Fase 2', 'analyzePhase2')
    .addItem('📊 Analizar Resultados Fase 3', 'analyzePhase3')
    .addSeparator()
    .addItem('📋 Exportar a PDF', 'exportToPDF')
    .addItem('🗑️ Limpiar Log', 'clearLog')
    .addToUi();
}

function clearLog() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const logSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.LOG);
  if (logSheet) {
    logSheet.clear();
    logSheet.appendRow(['Timestamp', 'Acción', 'Detalles']);
    SpreadsheetApp.getUi().alert('Log limpiado');
  }
}
