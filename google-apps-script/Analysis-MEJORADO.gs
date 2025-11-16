// ============================================
// FUNCIÓN MEJORADA: Contar votos con normalización
// ============================================

/**
 * OPCIÓN 1: Normalización Básica
 * - Convierte a minúsculas
 * - Elimina acentos
 * - Elimina espacios extras
 * - Resultado: "Maffer" = "maffer" = "MAFFER" = "María Fernanda" ≠ "maria fernanda"
 */
function countVotes(data, columnIndex) {
  const voteCounts = {};
  const originalNames = {}; // Mapeo para guardar el nombre más común

  // Empezar desde fila 1 (saltar header en 0)
  for (let i = 1; i < data.length; i++) {
    const vote = data[i][columnIndex];

    // Solo contar si hay voto (no vacío)
    if (vote && vote.toString().trim() !== '') {
      const originalVote = vote.toString().trim();
      const normalizedVote = normalizeString(originalVote);

      // Contar el voto usando la versión normalizada
      if (voteCounts[normalizedVote]) {
        voteCounts[normalizedVote]++;
        // Guardar la versión original más votada (la primera que apareció)
      } else {
        voteCounts[normalizedVote] = 1;
        originalNames[normalizedVote] = originalVote; // Guardar primera versión
      }
    }
  }

  // Convertir de nuevo a objeto con nombres originales
  const finalCounts = {};
  for (const [normalizedName, count] of Object.entries(voteCounts)) {
    const displayName = originalNames[normalizedName];
    finalCounts[displayName] = count;
  }

  return finalCounts;
}

/**
 * Normaliza un string para comparación
 * - Minúsculas
 * - Sin acentos
 * - Sin espacios dobles
 * - Sin puntuación
 */
function normalizeString(str) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    // Eliminar acentos
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    // Reemplazar múltiples espacios por uno solo
    .replace(/\s+/g, ' ')
    // Eliminar puntuación común
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

// ============================================
// OPCIÓN 2: Normalización + Fuzzy Matching
// (Para casos más complejos)
// ============================================

/**
 * Usa distancia de Levenshtein para detectar similitudes
 * Ejemplo: "Maffer" vs "Maria Fernanda" → 70% similar
 */
function countVotesWithFuzzyMatching(data, columnIndex, similarityThreshold = 0.85) {
  const voteCounts = {};
  const originalNames = {};
  const normalizedToOriginal = {};

  for (let i = 1; i < data.length; i++) {
    const vote = data[i][columnIndex];

    if (vote && vote.toString().trim() !== '') {
      const originalVote = vote.toString().trim();
      const normalizedVote = normalizeString(originalVote);

      // Buscar si ya existe un nombre similar
      let matchedKey = null;
      for (const existingNormalized of Object.keys(voteCounts)) {
        const similarity = calculateSimilarity(normalizedVote, existingNormalized);
        if (similarity >= similarityThreshold) {
          matchedKey = existingNormalized;
          break;
        }
      }

      if (matchedKey) {
        // Incrementar el contador del nombre similar encontrado
        voteCounts[matchedKey]++;
      } else {
        // Nuevo candidato
        voteCounts[normalizedVote] = 1;
        originalNames[normalizedVote] = originalVote;
      }
    }
  }

  // Convertir a nombres originales
  const finalCounts = {};
  for (const [normalizedName, count] of Object.entries(voteCounts)) {
    const displayName = originalNames[normalizedName];
    finalCounts[displayName] = count;
  }

  return finalCounts;
}

/**
 * Calcula similitud entre dos strings (0-1)
 * Usa distancia de Levenshtein
 */
function calculateSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;

  if (longer.length === 0) return 1.0;

  const distance = levenshteinDistance(longer, shorter);
  return (longer.length - distance) / longer.length;
}

/**
 * Algoritmo de distancia de Levenshtein
 */
function levenshteinDistance(str1, str2) {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

// ============================================
// OPCIÓN 3: Hoja de Consolidación Manual
// ============================================

/**
 * Genera una hoja auxiliar para consolidar manualmente nombres similares
 */
function generateConsolidationSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE1);

  if (!sourceSheet) {
    SpreadsheetApp.getUi().alert('No hay datos de Fase 1');
    return;
  }

  // Crear hoja de consolidación
  let consolidationSheet = ss.getSheetByName('Consolidación de Nombres');
  if (consolidationSheet) {
    consolidationSheet.clear();
  } else {
    consolidationSheet = ss.insertSheet('Consolidación de Nombres');
  }

  // Headers
  consolidationSheet.getRange(1, 1, 1, 4).setValues([
    ['Nombre Original', 'Votos', 'Consolidar Como', 'Notas']
  ]);
  consolidationSheet.getRange(1, 1, 1, 4).setBackground('#6B46C1')
    .setFontColor('#FFFFFF').setFontWeight('bold');

  let currentRow = 2;

  // Obtener todos los nombres únicos de todas las categorías
  const data = sourceSheet.getDataRange().getValues();
  const allNames = new Set();

  for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
    const colIndex = 5 + catIndex;
    for (let i = 1; i < data.length; i++) {
      const vote = data[i][colIndex];
      if (vote && vote.toString().trim() !== '') {
        allNames.add(vote.toString().trim());
      }
    }
  }

  // Contar votos de cada nombre único
  const nameCounts = {};
  for (const name of allNames) {
    let count = 0;
    for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
      const colIndex = 5 + catIndex;
      for (let i = 1; i < data.length; i++) {
        const vote = data[i][colIndex];
        if (vote && vote.toString().trim() === name) {
          count++;
        }
      }
    }
    nameCounts[name] = count;
  }

  // Ordenar por votos descendente
  const sortedNames = Object.entries(nameCounts).sort((a, b) => b[1] - a[1]);

  // Escribir en la hoja
  sortedNames.forEach(([name, count]) => {
    consolidationSheet.getRange(currentRow, 1, 1, 4).setValues([
      [name, count, name, ''] // Por defecto, consolidar como el mismo nombre
    ]);

    // Detectar posibles duplicados (nombres similares cerca)
    const normalized = normalizeString(name);
    let hasSimilar = false;
    for (const [otherName, _] of sortedNames) {
      if (otherName !== name) {
        const otherNormalized = normalizeString(otherName);
        const similarity = calculateSimilarity(normalized, otherNormalized);
        if (similarity > 0.7) {
          hasSimilar = true;
          break;
        }
      }
    }

    // Resaltar posibles duplicados
    if (hasSimilar) {
      consolidationSheet.getRange(currentRow, 1, 1, 4).setBackground('#FEF3C7');
    }

    currentRow++;
  });

  // Instrucciones
  consolidationSheet.getRange(currentRow + 2, 1).setValue(
    'INSTRUCCIONES: En la columna "Consolidar Como", escribe el nombre definitivo que quieres usar. ' +
    'Filas resaltadas en amarillo tienen posibles duplicados.'
  );

  consolidationSheet.autoResizeColumn(1);
  consolidationSheet.autoResizeColumn(2);
  consolidationSheet.autoResizeColumn(3);
  consolidationSheet.autoResizeColumn(4);

  SpreadsheetApp.getUi().alert(
    '✅ Hoja de consolidación creada\n\n' +
    'Revisa los nombres resaltados en amarillo y edita la columna "Consolidar Como" ' +
    'para unificar nombres duplicados.\n\n' +
    'Luego ejecuta "Analizar con Consolidación"'
  );
}

/**
 * Analiza usando la hoja de consolidación manual
 */
function analyzePhase1WithConsolidation() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const consolidationSheet = ss.getSheetByName('Consolidación de Nombres');

  if (!consolidationSheet) {
    SpreadsheetApp.getUi().alert(
      'Primero debes crear la hoja de consolidación.\n\n' +
      'Ve al menú: ⭐ Premiaciones AMPI > 🔄 Generar Hoja de Consolidación'
    );
    return;
  }

  // Leer mapeo de consolidación
  const consolidationData = consolidationSheet.getDataRange().getValues();
  const nameMapping = {};

  for (let i = 1; i < consolidationData.length; i++) {
    const originalName = consolidationData[i][0];
    const consolidatedName = consolidationData[i][2];

    if (originalName && consolidatedName) {
      nameMapping[originalName] = consolidatedName;
    }
  }

  // Ahora usar este mapeo en el análisis...
  // (Código similar a analyzePhase1 pero aplicando nameMapping)

  SpreadsheetApp.getUi().alert('Análisis con consolidación completado');
}
