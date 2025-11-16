/**
 * ANÁLISIS DE RESULTADOS
 * Scripts para contar votos y generar reportes por fase
 */

// ============================================
// ANALIZAR FASE 1 - Candidatos Iniciales
// ============================================

function analyzePhase1() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE1);

    if (!sourceSheet) {
      SpreadsheetApp.getUi().alert('No hay datos de Fase 1');
      return;
    }

    // Crear o limpiar sheet de resultados
    let resultsSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.RESULTADOS_FASE1);
    if (resultsSheet) {
      resultsSheet.clear();
    } else {
      resultsSheet = ss.insertSheet(CONFIG.SHEET_NAMES.RESULTADOS_FASE1);
    }

    // Analizar cada categoría
    const data = sourceSheet.getDataRange().getValues();
    const startRow = 3; // Fila donde empezarán los resultados
    let currentRow = startRow;

    // Headers generales
    resultsSheet.getRange(1, 1, 1, 5).setValues([
      ['RESULTADOS FASE 1 - PREMIACIONES AMPI 2025', '', '', '', '']
    ]);
    resultsSheet.getRange(1, 1, 1, 5).merge();
    resultsSheet.getRange(1, 1).setBackground('#002147').setFontColor('#FFFFFF')
      .setFontSize(14).setFontWeight('bold').setHorizontalAlignment('center');

    // Analizar cada categoría (columnas 6-15)
    for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
      const colIndex = 5 + catIndex; // Columna F = 5, G = 6, etc.
      const categoryName = CONFIG.CATEGORIAS[catIndex];

      // Contar votos para esta categoría
      const voteCounts = countVotes(data, colIndex);

      // Escribir resultados de esta categoría
      resultsSheet.getRange(currentRow, 1).setValue(categoryName);
      resultsSheet.getRange(currentRow, 1).setBackground('#6B46C1')
        .setFontColor('#FFFFFF').setFontWeight('bold');

      currentRow++;

      // Headers de la tabla
      resultsSheet.getRange(currentRow, 1, 1, 3).setValues([
        ['Nombre del Asesor', 'Votos', 'Porcentaje']
      ]);
      resultsSheet.getRange(currentRow, 1, 1, 3).setBackground('#E5E7EB')
        .setFontWeight('bold');

      currentRow++;

      // Ordenar por votos descendente
      const sortedVotes = Object.entries(voteCounts).sort((a, b) => b[1] - a[1]);

      // Escribir top votados
      const totalVotes = sortedVotes.reduce((sum, [_, count]) => sum + count, 0);
      const topCandidates = sortedVotes.slice(0, 10); // Top 10

      topCandidates.forEach(([name, count], index) => {
        const percentage = totalVotes > 0 ? (count / totalVotes * 100).toFixed(1) : 0;
        resultsSheet.getRange(currentRow, 1, 1, 3).setValues([
          [name, count, percentage + '%']
        ]);

        // Destacar top 3
        if (index < 3) {
          resultsSheet.getRange(currentRow, 1, 1, 3).setBackground('#FEF3C7');
        }

        currentRow++;
      });

      currentRow += 2; // Espacio entre categorías
    }

    // Estadísticas generales
    currentRow += 2;
    resultsSheet.getRange(currentRow, 1).setValue('ESTADÍSTICAS GENERALES');
    resultsSheet.getRange(currentRow, 1).setFontWeight('bold').setFontSize(12);
    currentRow++;

    const totalVoters = data.length - 1; // -1 para header
    resultsSheet.getRange(currentRow, 1, 1, 2).setValues([['Total de Votantes:', totalVoters]]);
    currentRow++;

    const timestamp = new Date();
    resultsSheet.getRange(currentRow, 1, 1, 2).setValues([
      ['Análisis generado:', Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss')]
    ]);

    // Auto-ajustar columnas
    resultsSheet.autoResizeColumn(1);
    resultsSheet.autoResizeColumn(2);
    resultsSheet.autoResizeColumn(3);

    SpreadsheetApp.getUi().alert('✅ Análisis Fase 1 completado\n\nRevisa la hoja: ' + CONFIG.SHEET_NAMES.RESULTADOS_FASE1);
    logActivity('Análisis Fase 1', 'Completado exitosamente');

  } catch (error) {
    SpreadsheetApp.getUi().alert('Error: ' + error.toString());
    logActivity('ERROR Análisis Fase 1', error.toString());
  }
}

// ============================================
// ANALIZAR FASE 2 - Nominados
// ============================================

function analyzePhase2() {
  // Similar a analyzePhase1 pero con datos de Fase 2
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE2);

    if (!sourceSheet) {
      SpreadsheetApp.getUi().alert('No hay datos de Fase 2');
      return;
    }

    let resultsSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.RESULTADOS_FASE2);
    if (resultsSheet) {
      resultsSheet.clear();
    } else {
      resultsSheet = ss.insertSheet(CONFIG.SHEET_NAMES.RESULTADOS_FASE2);
    }

    const data = sourceSheet.getDataRange().getValues();
    let currentRow = 3;

    resultsSheet.getRange(1, 1, 1, 5).setValues([
      ['RESULTADOS FASE 2 - NOMINADOS', '', '', '', '']
    ]);
    resultsSheet.getRange(1, 1, 1, 5).merge();
    resultsSheet.getRange(1, 1).setBackground('#002147').setFontColor('#FFFFFF')
      .setFontSize(14).setFontWeight('bold').setHorizontalAlignment('center');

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
      const topCandidates = sortedVotes.slice(0, 5); // Top 5 nominados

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

    resultsSheet.autoResizeColumn(1);
    resultsSheet.autoResizeColumn(2);
    resultsSheet.autoResizeColumn(3);

    SpreadsheetApp.getUi().alert('✅ Análisis Fase 2 completado');
    logActivity('Análisis Fase 2', 'Completado exitosamente');

  } catch (error) {
    SpreadsheetApp.getUi().alert('Error: ' + error.toString());
    logActivity('ERROR Análisis Fase 2', error.toString());
  }
}

// ============================================
// ANALIZAR FASE 3 - GANADORES FINALES
// ============================================

function analyzePhase3() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE3);

    if (!sourceSheet) {
      SpreadsheetApp.getUi().alert('No hay datos de Fase 3');
      return;
    }

    let winnersSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.GANADORES);
    if (winnersSheet) {
      winnersSheet.clear();
    } else {
      winnersSheet = ss.insertSheet(CONFIG.SHEET_NAMES.GANADORES);
    }

    const data = sourceSheet.getDataRange().getValues();
    let currentRow = 3;

    // Header principal
    winnersSheet.getRange(1, 1, 1, 5).setValues([
      ['🏆 GANADORES PREMIACIONES AMPI RIVIERA NAYARIT 2025 🏆', '', '', '', '']
    ]);
    winnersSheet.getRange(1, 1, 1, 5).merge();
    winnersSheet.getRange(1, 1).setBackground('#002147').setFontColor('#FFFFFF')
      .setFontSize(16).setFontWeight('bold').setHorizontalAlignment('center');

    // Tabla de ganadores
    winnersSheet.getRange(currentRow, 1, 1, 4).setValues([
      ['Categoría', 'Ganador', 'Votos', 'Porcentaje']
    ]);
    winnersSheet.getRange(currentRow, 1, 1, 4).setBackground('#6B46C1')
      .setFontColor('#FFFFFF').setFontWeight('bold');

    currentRow++;

    // Determinar ganadores por categoría
    for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
      const colIndex = 5 + catIndex;
      const categoryName = CONFIG.CATEGORIAS[catIndex];

      const voteCounts = countVotes(data, colIndex);
      const sortedVotes = Object.entries(voteCounts).sort((a, b) => b[1] - a[1]);

      if (sortedVotes.length > 0) {
        const [winner, votes] = sortedVotes[0];
        const totalVotes = sortedVotes.reduce((sum, [_, count]) => sum + count, 0);
        const percentage = totalVotes > 0 ? (votes / totalVotes * 100).toFixed(1) : 0;

        winnersSheet.getRange(currentRow, 1, 1, 4).setValues([
          [categoryName, winner, votes, percentage + '%']
        ]);

        // Formato dorado para ganadores
        winnersSheet.getRange(currentRow, 1, 1, 4).setBackground('#FEF3C7');

        currentRow++;
      }
    }

    // Estadísticas
    currentRow += 2;
    const totalVoters = data.length - 1;
    winnersSheet.getRange(currentRow, 1, 1, 2).setValues([['Total de Votantes en Fase 3:', totalVoters]]);
    currentRow++;

    const timestamp = new Date();
    winnersSheet.getRange(currentRow, 1, 1, 2).setValues([
      ['Resultados finales generados:', Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss')]
    ]);

    winnersSheet.autoResizeColumn(1);
    winnersSheet.autoResizeColumn(2);
    winnersSheet.autoResizeColumn(3);
    winnersSheet.autoResizeColumn(4);

    SpreadsheetApp.getUi().alert('🏆 ¡Ganadores determinados!\n\nRevisa la hoja: ' + CONFIG.SHEET_NAMES.GANADORES);
    logActivity('Análisis Fase 3', 'Ganadores determinados');

  } catch (error) {
    SpreadsheetApp.getUi().alert('Error: ' + error.toString());
    logActivity('ERROR Análisis Fase 3', error.toString());
  }
}

// ============================================
// FUNCIÓN AUXILIAR: Contar votos por columna
// ============================================

function countVotes(data, columnIndex) {
  const voteCounts = {};
  const originalNames = {}; // Guardar primera versión de cada nombre

  // Empezar desde fila 1 (saltar header en 0)
  for (let i = 1; i < data.length; i++) {
    const vote = data[i][columnIndex];

    // Solo contar si hay voto (no vacío)
    if (vote && vote.toString().trim() !== '') {
      const originalVote = vote.toString().trim();
      const normalizedVote = normalizeString(originalVote);

      // Contar el voto usando la versión normalizada como clave
      if (voteCounts[normalizedVote]) {
        voteCounts[normalizedVote]++;
      } else {
        voteCounts[normalizedVote] = 1;
        originalNames[normalizedVote] = originalVote; // Guardar la primera versión
      }
    }
  }

  // Convertir de nuevo a objeto con nombres originales para mostrar
  const finalCounts = {};
  for (const [normalizedName, count] of Object.entries(voteCounts)) {
    const displayName = originalNames[normalizedName];
    finalCounts[displayName] = count;
  }

  return finalCounts;
}

// ============================================
// FUNCIÓN AUXILIAR: Normalizar strings
// ============================================

/**
 * Normaliza un string para comparación
 * - Convierte a minúsculas
 * - Elimina acentos (á→a, é→e, etc.)
 * - Elimina espacios extras
 * - Elimina puntuación común
 *
 * Ejemplos:
 * - "María Fernández" → "maria fernandez"
 * - "JUAN  PÉREZ" → "juan perez"
 * - "José Luis" → "jose luis"
 */
function normalizeString(str) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    // Eliminar acentos usando normalización Unicode
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    // Reemplazar múltiples espacios por uno solo
    .replace(/\s+/g, ' ')
    // Eliminar puntuación común
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

// ============================================
// EXPORTAR RESULTADOS A PDF
// ============================================

function exportToPDF() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();

  const result = ui.alert(
    'Exportar a PDF',
    '¿Qué hoja deseas exportar?\n\n1. Resultados Fase 1\n2. Resultados Fase 2\n3. Ganadores Finales',
    ui.ButtonSet.YES_NO_CANCEL
  );

  // Esta función requiere configuración adicional de Drive API
  ui.alert('Para exportar a PDF, usa: Archivo > Descargar > PDF en el menú de Google Sheets');
}
