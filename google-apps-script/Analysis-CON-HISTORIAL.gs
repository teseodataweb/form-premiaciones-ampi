/**
 * VERSIÓN MEJORADA: Análisis con Historial
 * Cada análisis crea una nueva hoja con timestamp
 * No borra resultados anteriores
 */

// ============================================
// ANALIZAR FASE 1 - CON HISTORIAL
// ============================================

function analyzePhase1WithHistory() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE1);

    if (!sourceSheet) {
      SpreadsheetApp.getUi().alert('No hay datos de Fase 1');
      return;
    }

    // Crear nombre con timestamp
    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      'yyyy-MM-dd HH:mm'
    );
    const sheetName = `📊 Resultados Fase 1 - ${timestamp}`;

    // Crear nueva hoja (NO limpiar existente)
    let resultsSheet = ss.insertSheet(sheetName);

    // Mover la hoja al final para no desordenar
    ss.moveActiveSheet(ss.getNumSheets());

    const data = sourceSheet.getDataRange().getValues();
    let currentRow = 3;

    // Headers generales
    resultsSheet.getRange(1, 1, 1, 5).setValues([
      ['RESULTADOS FASE 1 - PREMIACIONES AMPI 2025', '', '', '', '']
    ]);
    resultsSheet.getRange(1, 1, 1, 5).merge();
    resultsSheet.getRange(1, 1).setBackground('#002147').setFontColor('#FFFFFF')
      .setFontSize(14).setFontWeight('bold').setHorizontalAlignment('center');

    // Info del análisis
    resultsSheet.getRange(2, 1).setValue(`Generado: ${timestamp}`);
    resultsSheet.getRange(2, 1).setFontStyle('italic').setFontSize(10);

    // Analizar cada categoría
    for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
      const colIndex = 5 + catIndex;
      const categoryName = CONFIG.CATEGORIAS[catIndex];

      const voteCounts = countVotes(data, colIndex);

      resultsSheet.getRange(currentRow, 1).setValue(categoryName);
      resultsSheet.getRange(currentRow, 1).setBackground('#6B46C1')
        .setFontColor('#FFFFFF').setFontWeight('bold');

      currentRow++;

      resultsSheet.getRange(currentRow, 1, 1, 3).setValues([
        ['Nombre del Asesor', 'Votos', 'Porcentaje']
      ]);
      resultsSheet.getRange(currentRow, 1, 1, 3).setBackground('#E5E7EB')
        .setFontWeight('bold');

      currentRow++;

      const sortedVotes = Object.entries(voteCounts).sort((a, b) => b[1] - a[1]);
      const totalVotes = sortedVotes.reduce((sum, [_, count]) => sum + count, 0);
      const topCandidates = sortedVotes.slice(0, 10);

      topCandidates.forEach(([name, count], index) => {
        const percentage = totalVotes > 0 ? (count / totalVotes * 100).toFixed(1) : 0;
        resultsSheet.getRange(currentRow, 1, 1, 3).setValues([
          [name, count, percentage + '%']
        ]);

        if (index < 3) {
          resultsSheet.getRange(currentRow, 1, 1, 3).setBackground('#FEF3C7');
        }

        currentRow++;
      });

      currentRow += 2;
    }

    // Estadísticas generales
    currentRow += 2;
    resultsSheet.getRange(currentRow, 1).setValue('ESTADÍSTICAS GENERALES');
    resultsSheet.getRange(currentRow, 1).setFontWeight('bold').setFontSize(12);
    currentRow++;

    const totalVoters = data.length - 1;
    resultsSheet.getRange(currentRow, 1, 1, 2).setValues([['Total de Votantes:', totalVoters]]);
    currentRow++;

    resultsSheet.getRange(currentRow, 1, 1, 2).setValues([
      ['Análisis generado:', timestamp]
    ]);

    // Auto-ajustar columnas
    resultsSheet.autoResizeColumn(1);
    resultsSheet.autoResizeColumn(2);
    resultsSheet.autoResizeColumn(3);

    // Opcional: Borrar hojas antiguas automáticamente (mantener solo las últimas 5)
    cleanOldResultSheets(ss, 5);

    SpreadsheetApp.getUi().alert(
      '✅ Análisis completado\n\n' +
      'Nueva hoja creada: ' + sheetName + '\n\n' +
      'Los resultados anteriores se mantienen para comparación.'
    );

    logActivity('Análisis Fase 1 (con historial)', 'Hoja: ' + sheetName);

  } catch (error) {
    SpreadsheetApp.getUi().alert('Error: ' + error.toString());
    logActivity('ERROR Análisis Fase 1', error.toString());
  }
}

// ============================================
// LIMPIAR HOJAS ANTIGUAS
// ============================================

function cleanOldResultSheets(ss, keepLast = 5) {
  try {
    const allSheets = ss.getSheets();

    // Filtrar solo hojas de resultados Fase 1
    const resultSheets = allSheets.filter(sheet =>
      sheet.getName().includes('Resultados Fase 1')
    );

    // Ordenar por fecha (más reciente primero)
    resultSheets.sort((a, b) => {
      const dateA = extractDateFromSheetName(a.getName());
      const dateB = extractDateFromSheetName(b.getName());
      return dateB - dateA; // Descendente
    });

    // Eliminar las más antiguas (mantener solo las últimas X)
    if (resultSheets.length > keepLast) {
      const sheetsToDelete = resultSheets.slice(keepLast);
      sheetsToDelete.forEach(sheet => {
        ss.deleteSheet(sheet);
        logActivity('Limpieza automática', 'Eliminada: ' + sheet.getName());
      });
    }

  } catch (error) {
    // Silenciar error de limpieza (no es crítico)
    console.log('Error limpiando hojas: ' + error);
  }
}

function extractDateFromSheetName(name) {
  try {
    // Extraer fecha del formato: "Resultados Fase 1 - 2025-01-14 10:30"
    const match = name.match(/(\d{4}-\d{2}-\d{2} \d{2}:\d{2})/);
    if (match) {
      return new Date(match[1].replace(' ', 'T'));
    }
  } catch (error) {
    console.log('Error extrayendo fecha: ' + error);
  }
  return new Date(0); // Fecha muy antigua si falla
}

// ============================================
// COMPARAR DOS ANÁLISIS
// ============================================

function compareAnalyses() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();

  // Obtener todas las hojas de resultados
  const allSheets = ss.getSheets();
  const resultSheets = allSheets.filter(sheet =>
    sheet.getName().includes('Resultados Fase 1')
  );

  if (resultSheets.length < 2) {
    ui.alert('Necesitas al menos 2 análisis para comparar.');
    return;
  }

  // Crear hoja de comparación
  const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  const compSheet = ss.insertSheet(`🔄 Comparación - ${timestamp}`);

  compSheet.getRange(1, 1).setValue('COMPARACIÓN DE ANÁLISIS');
  compSheet.getRange(1, 1).setFontSize(16).setFontWeight('bold');

  // Listar análisis disponibles
  let row = 3;
  compSheet.getRange(row, 1).setValue('Análisis Disponibles:');
  compSheet.getRange(row, 1).setFontWeight('bold');
  row++;

  resultSheets.forEach((sheet, index) => {
    compSheet.getRange(row, 1).setValue(`${index + 1}. ${sheet.getName()}`);
    row++;
  });

  ui.alert(
    'Hoja de comparación creada.\n\n' +
    'Próximamente: Función automática de comparación entre dos análisis.'
  );
}
