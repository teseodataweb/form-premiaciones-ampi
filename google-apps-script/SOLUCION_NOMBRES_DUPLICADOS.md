# 🔍 Solución al Problema de Nombres Duplicados
## Guía Práctica para AMPI Riviera Nayarit 2025

---

## ❌ El Problema Actual

Con la implementación actual, estos votos se cuentan **por separado**:

| Voto Registrado | Conteo Actual | ¿Es la misma persona? |
|-----------------|---------------|----------------------|
| Maffer | 1 voto | ✅ Probablemente SÍ |
| maffer | 1 voto | ✅ Probablemente SÍ |
| MAFFER | 1 voto | ✅ Probablemente SÍ |
| Maria Fernanda | 1 voto | ⚠️ Tal vez (apodo/nombre real) |
| María Fernanda | 1 voto | ✅ SÍ (con acento) |
| Maria  Fernanda | 1 voto | ✅ SÍ (espacio doble) |

**Resultado:** 6 candidatos diferentes cuando probablemente sea **1 sola persona**.

---

## ✅ 3 Soluciones Disponibles

### **Opción 1: Normalización Básica** ⭐ RECOMENDADA

**Qué hace:**
- Convierte todo a minúsculas
- Elimina acentos
- Elimina espacios extras y puntuación

**Resultado:**
- "Maffer" = "maffer" = "MAFFER" = "Máffer" → **1 candidato**
- "María Fernández" = "Maria Fernandez" = "maria fernández" → **1 candidato**
- "Juan Pérez" = "juan perez" = "JUAN PEREZ" → **1 candidato**

**Limitaciones:**
- "Maffer" ≠ "Maria Fernanda" (siguen siendo diferentes)
- "Juan Pérez" ≠ "Juan P." (abreviaciones no se detectan)
- "Jose Luis" ≠ "José" (apodos no se unifican automáticamente)

**✅ Ventajas:**
- Rápida implementación
- Resuelve el 80% de los casos
- Sin falsos positivos
- Fácil de explicar

**❌ Desventajas:**
- No detecta apodos vs nombres reales
- No detecta abreviaciones

**Cuándo usar:** Cuando la mayoría de votantes escriben nombres completos correctamente

---

### **Opción 2: Fuzzy Matching (Similitud)** 🔬 AVANZADA

**Qué hace:**
- Normalización básica +
- Calcula similitud entre nombres (algoritmo Levenshtein)
- Si similitud > 85%, los considera iguales

**Resultado:**
- "Maffer" vs "Mafeer" → 83% similar → **Pueden unificarse**
- "Juan Pérez" vs "Juan Perez" → 100% similar → **Se unifican**
- "María" vs "Maria" → 100% similar → **Se unifican**
- "José Luis" vs "Jose" → 50% similar → **NO se unifican** (correcto)

**Ejemplo real:**
```
Similitud("Maffer", "Maria Fernanda") = 30% → NO se unifican ✅
Similitud("Juan Pérez", "Juan Perez") = 100% → SÍ se unifican ✅
Similitud("Roberto", "Roberta") = 85% → SÍ se unifican ⚠️ (puede ser error)
```

**✅ Ventajas:**
- Detecta errores tipográficos
- Muy flexible
- Ideal para nombres difíciles

**❌ Desventajas:**
- Puede crear falsos positivos (ej: "Roberto" = "Roberta")
- Más lento en grandes volúmenes
- Requiere ajustar el threshold (umbral)

**Cuándo usar:** Cuando hay muchos errores tipográficos o nombres complejos

---

### **Opción 3: Hoja de Consolidación Manual** 📋 MÁS SEGURA

**Qué hace:**
1. Genera una hoja con todos los nombres únicos
2. Cuenta votos de cada variación
3. Resalta posibles duplicados en amarillo
4. Tú editas manualmente qué nombres consolidar

**Proceso:**
```
1. Ejecutar: "Generar Hoja de Consolidación"
   ↓
2. Se crea hoja con tabla:

   | Nombre Original | Votos | Consolidar Como | Notas |
   |-----------------|-------|-----------------|-------|
   | Maffer          | 45    | María Fernanda  |       |
   | MAFFER          | 12    | María Fernanda  |       |
   | María Fernanda  | 23    | María Fernanda  |       |
   | Juan Pérez      | 67    | Juan Pérez      |       |
   | juan perez      | 8     | Juan Pérez      |       |

   (Nombres similares resaltados en amarillo)
   ↓
3. Tú editas la columna "Consolidar Como"
   ↓
4. Ejecutar: "Analizar con Consolidación"
   ↓
5. Resultado final con nombres unificados
```

**✅ Ventajas:**
- **100% preciso** (tú decides)
- Detecta apodos, abreviaciones, todo
- Control total
- Transparencia completa

**❌ Desventajas:**
- Requiere trabajo manual (15-30 min)
- Debes conocer a los candidatos

**Cuándo usar:** Cuando la precisión es crítica y tienes tiempo para revisión manual

---

## 🎯 ¿Cuál Elegir para AMPI?

### Mi Recomendación: **Combinación 1 + 3**

**FASE 1:**
1. **Usa Opción 1 (Normalización Básica)** en el primer análisis
2. Revisa los Top 20 de cada categoría
3. Si ves nombres sospechosos de ser duplicados:
   - Ejecuta **Opción 3 (Consolidación Manual)**
   - Corrige manualmente solo los Top candidatos
4. Ejecuta análisis final con consolidación

**FASE 2 y 3:**
- Ya no habrá problema porque usarás dropdowns con nombres preseleccionados

---

## 🚀 Implementación Paso a Paso

### **Para Opción 1 (Normalización Básica)** - MÁS RÁPIDA

1. Abre tu Apps Script
2. En el archivo `Analysis.gs`, **reemplaza** la función `countVotes` (líneas 297-318) con esta:

```javascript
function countVotes(data, columnIndex) {
  const voteCounts = {};
  const originalNames = {};

  for (let i = 1; i < data.length; i++) {
    const vote = data[i][columnIndex];

    if (vote && vote.toString().trim() !== '') {
      const originalVote = vote.toString().trim();
      const normalizedVote = normalizeString(originalVote);

      if (voteCounts[normalizedVote]) {
        voteCounts[normalizedVote]++;
      } else {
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

// Agregar esta función nueva al final del archivo
function normalizeString(str) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ' ')
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}
```

3. **Guardar** (Ctrl + S)
4. Ejecuta de nuevo: **📊 Analizar Resultados Fase 1**
5. ¡Listo! Ahora unificará nombres similares

---

### **Para Opción 3 (Consolidación Manual)** - MÁS PRECISA

1. En Apps Script, agrega al final de `Analysis.gs` el código de `Analysis-MEJORADO.gs` (función `generateConsolidationSheet`)

2. Actualiza el menú `onOpen()` en `Code.gs`:

```javascript
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('⭐ Premiaciones AMPI')
    .addItem('🔧 Inicializar Sheets', 'initializeSheets')
    .addSeparator()
    .addItem('📊 Analizar Resultados Fase 1', 'analyzePhase1')
    .addItem('📊 Analizar Resultados Fase 2', 'analyzePhase2')
    .addItem('📊 Analizar Resultados Fase 3', 'analyzePhase3')
    .addSeparator()
    .addItem('🔄 Generar Hoja de Consolidación', 'generateConsolidationSheet')  // ⬅️ NUEVO
    .addSeparator()
    .addItem('📋 Exportar a PDF', 'exportToPDF')
    .addItem('🗑️ Limpiar Log', 'clearLog')
    .addToUi();
}
```

3. **Uso:**
   - Ejecuta: **🔄 Generar Hoja de Consolidación**
   - Revisa la hoja creada
   - Edita columna "Consolidar Como"
   - Los nombres resaltados en amarillo son sospechosos de ser duplicados

---

## 📊 Ejemplo Comparativo

### Datos de Prueba:
```
Votos recibidos:
- "Maffer" (15 votos)
- "MAFFER" (8 votos)
- "María Fernanda" (12 votos)
- "maria fernanda" (5 votos)
- "Juan Pérez" (20 votos)
- "juan perez" (7 votos)
```

### Resultados según Opción:

**SIN NORMALIZACIÓN (actual):**
```
1. Juan Pérez - 20 votos
2. Maffer - 15 votos
3. María Fernanda - 12 votos
4. MAFFER - 8 votos
5. juan perez - 7 votos
6. maria fernanda - 5 votos
```

**CON NORMALIZACIÓN BÁSICA (Opción 1):**
```
1. Juan Pérez - 27 votos (unificó "Juan Pérez" + "juan perez")
2. Maffer - 23 votos (unificó "Maffer" + "MAFFER")
3. María Fernanda - 17 votos (unificó "María Fernanda" + "maria fernanda")
```

**CON CONSOLIDACIÓN MANUAL (Opción 3):**
```
Si decides que "Maffer" es apodo de "María Fernanda":

1. María Fernanda - 40 votos (todos unificados manualmente)
2. Juan Pérez - 27 votos
```

---

## 🎯 Recomendación Final para AMPI

### **Estrategia Híbrida:**

**1. Durante la Fase 1 (ahora):**
- Implementa **Normalización Básica** (Opción 1)
- Esto resuelve 80% de duplicados automáticamente

**2. Antes de cerrar Fase 1:**
- Genera **Hoja de Consolidación** (Opción 3)
- Revisa manualmente solo los Top 20-30 por categoría
- Consolida apodos conocidos (ej: "Maffer" → "María Fernanda")
- Ejecuta análisis final

**3. Para Fase 2:**
- Usa los nombres consolidados en dropdowns
- ¡Problema resuelto! (ya no hay texto libre)

**Tiempo estimado:** 30 minutos de revisión manual para toda la Fase 1

---

## 📁 Archivos Creados

He creado un nuevo archivo con todo el código:
- `Analysis-MEJORADO.gs` → Contiene las 3 opciones listas para usar

---

## ❓ FAQ

**P: ¿Puedo cambiar de opción después?**
R: Sí, solo reemplaza la función countVotes y vuelve a ejecutar el análisis.

**P: ¿Se pierden datos al consolidar?**
R: No, los datos originales siguen en "Votaciones Fase 1". Solo cambia el análisis.

**P: ¿Qué pasa si consolido mal?**
R: Puedes editar la hoja de consolidación y volver a ejecutar el análisis.

**P: ¿Cómo sé si "Maffer" es "María Fernanda"?**
R: Pregunta en el grupo de AMPI o revisa la lista de miembros. La consolidación manual permite esto.

---

**¿Quieres que implemente la Opción 1 (Normalización Básica) en tu Analysis.gs actual? Es la más rápida y resuelve la mayoría de casos.**
