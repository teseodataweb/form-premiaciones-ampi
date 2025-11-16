# 🔄 Ejemplos de Código para Fases 2 y 3
## Adaptaciones del Formulario HTML

---

## 📋 FASE 2: Formulario con Dropdowns

Cuando termines la Fase 1 y tengas los Top 5 candidatos por categoría, actualiza el formulario para mostrar solo esos candidatos en dropdowns.

### Ejemplo de Categoría con Dropdown:

**ANTES (Fase 1 - Texto Libre):**
```html
<div>
    <label for="cat1">
        1. Biblioteca Inmobiliaria
        <span class="block font-normal text-[14px] text-edgray">Sabe de todo y te lo sustenta</span>
    </label>
    <input type="text" name="cat1" id="cat1" placeholder="Nombre del asesor/a">
</div>
```

**DESPUÉS (Fase 2 - Dropdown con Candidatos):**
```html
<div>
    <label for="cat1">
        1. Biblioteca Inmobiliaria
        <span class="block font-normal text-[14px] text-edgray">Sabe de todo y te lo sustenta</span>
    </label>
    <select name="cat1" id="cat1"
            class="border border-[#ECECEC] h-[50px] px-[20px] rounded-[4px] w-full focus:outline-none focus:border-edpurple">
        <option value="">-- Selecciona un candidato --</option>
        <option value="Juan Pérez">Juan Pérez (156 votos)</option>
        <option value="María García">María García (134 votos)</option>
        <option value="Carlos López">Carlos López (98 votos)</option>
        <option value="Ana Martínez">Ana Martínez (87 votos)</option>
        <option value="Roberto Sánchez">Roberto Sánchez (76 votos)</option>
    </select>
</div>
```

---

## 📝 Script Completo para Fase 2

### HTML completo de la sección de categorías:

```html
<!-- Categorías de Votación FASE 2 -->
<div class="bg-white border-2 border-edpurple/20 p-[25px] rounded-[10px]">
    <h3 class="font-semibold text-[24px] text-edblue mb-[10px]">Vota por los Nominados - Fase 2</h3>
    <p class="text-edgray text-[14px] mb-[25px]">Selecciona tu favorito de entre los candidatos más votados en la Fase 1. Todas las categorías son opcionales.</p>

    <div class="grid grid-cols-1 gap-[20px]">
        <!-- Categoría 1 -->
        <div>
            <label for="cat1" class="font-lato font-semibold text-edblue block mb-[8px]">
                1. Biblioteca Inmobiliaria
                <span class="block font-normal text-[14px] text-edgray">Sabe de todo y te lo sustenta</span>
            </label>
            <select name="cat1" id="cat1"
                    class="border border-[#ECECEC] h-[50px] px-[20px] rounded-[4px] w-full focus:outline-none focus:border-edpurple">
                <option value="">-- Selecciona un candidato --</option>
                <option value="Candidato 1A">Candidato 1A (156 votos)</option>
                <option value="Candidato 1B">Candidato 1B (134 votos)</option>
                <option value="Candidato 1C">Candidato 1C (98 votos)</option>
                <option value="Candidato 1D">Candidato 1D (87 votos)</option>
                <option value="Candidato 1E">Candidato 1E (76 votos)</option>
            </select>
        </div>

        <!-- Categoría 2 -->
        <div>
            <label for="cat2" class="font-lato font-semibold text-edblue block mb-[8px]">
                2. RP de la Bahía
                <span class="block font-normal text-[14px] text-edgray">Conoce a todos y todos lo conocen</span>
            </label>
            <select name="cat2" id="cat2"
                    class="border border-[#ECECEC] h-[50px] px-[20px] rounded-[4px] w-full focus:outline-none focus:border-edpurple">
                <option value="">-- Selecciona un candidato --</option>
                <option value="Candidato 2A">Candidato 2A (145 votos)</option>
                <option value="Candidato 2B">Candidato 2B (123 votos)</option>
                <option value="Candidato 2C">Candidato 2C (109 votos)</option>
                <option value="Candidato 2D">Candidato 2D (95 votos)</option>
                <option value="Candidato 2E">Candidato 2E (82 votos)</option>
            </select>
        </div>

        <!-- Repetir para las otras 8 categorías... -->

    </div>
</div>

<!-- Campo hidden para identificar la fase -->
<input type="hidden" name="form_id" value="premiaciones_ampi2025_fase2">
<input type="hidden" name="fase" value="2">
```

---

## 🏆 FASE 3: Formulario Final (3 Nominados)

### Ejemplo para Fase 3 (solo Top 3):

```html
<!-- Categorías de Votación FASE 3 - FINAL -->
<div class="bg-gradient-to-r from-yellow-50 to-purple-50 border-2 border-yellow-400 p-[30px] rounded-[10px]">
    <h3 class="font-semibold text-[28px] text-edblue mb-[10px]">
        🏆 Vota por los Ganadores - Fase Final
    </h3>
    <p class="text-edgray text-[16px] mb-[25px]">
        Esta es la votación definitiva. Los 3 nominados con más votos compiten por el premio.
        <strong>¡Tu voto decide al ganador!</strong>
    </p>

    <div class="grid grid-cols-1 gap-[25px]">
        <!-- Categoría 1 -->
        <div class="bg-white p-[20px] rounded-[8px] shadow-sm">
            <label for="cat1" class="font-lato font-semibold text-edblue block mb-[12px] text-[18px]">
                🏆 Biblioteca Inmobiliaria
                <span class="block font-normal text-[14px] text-edgray mt-[5px]">
                    Sabe de todo y te lo sustenta
                </span>
            </label>
            <select name="cat1" id="cat1" required
                    class="border-2 border-edpurple h-[55px] px-[20px] rounded-[8px] w-full focus:outline-none focus:border-edyellow">
                <option value="">-- Selecciona al ganador --</option>
                <option value="Finalista 1A">🥇 Finalista 1A (234 votos - Fase 2)</option>
                <option value="Finalista 1B">🥈 Finalista 1B (198 votos - Fase 2)</option>
                <option value="Finalista 1C">🥉 Finalista 1C (176 votos - Fase 2)</option>
            </select>
        </div>

        <!-- Categoría 2 -->
        <div class="bg-white p-[20px] rounded-[8px] shadow-sm">
            <label for="cat2" class="font-lato font-semibold text-edblue block mb-[12px] text-[18px]">
                🏆 RP de la Bahía
                <span class="block font-normal text-[14px] text-edgray mt-[5px]">
                    Conoce a todos y todos lo conocen
                </span>
            </label>
            <select name="cat2" id="cat2" required
                    class="border-2 border-edpurple h-[55px] px-[20px] rounded-[8px] w-full focus:outline-none focus:border-edyellow">
                <option value="">-- Selecciona al ganador --</option>
                <option value="Finalista 2A">🥇 Finalista 2A (256 votos - Fase 2)</option>
                <option value="Finalista 2B">🥈 Finalista 2B (221 votos - Fase 2)</option>
                <option value="Finalista 2C">🥉 Finalista 2C (189 votos - Fase 2)</option>
            </select>
        </div>

        <!-- Repetir para las otras 8 categorías... -->

    </div>
</div>

<!-- Campos hidden -->
<input type="hidden" name="form_id" value="premiaciones_ampi2025_fase3">
<input type="hidden" name="fase" value="3">

<!-- Botón especial para fase final -->
<button type="submit" class="bg-gradient-to-r from-edpurple to-yellow-500 h-[65px] px-[35px] rounded-[12px] text-[20px] font-bold text-white hover:from-yellow-500 hover:to-edpurple w-full transition-all transform hover:scale-105">
    🏆 VOTAR POR LOS GANADORES 🏆
    <span class="icon pl-[10px]"><i class="fa-solid fa-trophy"></i></span>
</button>
```

---

## 🔧 Modificar Google Apps Script entre Fases

### En `Code.gs`, cambiar la configuración:

```javascript
// FASE 1 (actual)
const CONFIG = {
  FASE_ACTUAL: 1,
  PREVENT_DUPLICATES: true,
  // ...
};

// FASE 2 (cambiar a esto cuando termine Fase 1)
const CONFIG = {
  FASE_ACTUAL: 2,  // ⬅️ CAMBIO AQUÍ
  PREVENT_DUPLICATES: true,  // Resetear duplicados por fase
  // ...
};

// FASE 3 (cambiar a esto cuando termine Fase 2)
const CONFIG = {
  FASE_ACTUAL: 3,  // ⬅️ CAMBIO AQUÍ
  PREVENT_DUPLICATES: true,
  // ...
};
```

**IMPORTANTE:** Después de cambiar `FASE_ACTUAL`, debes:
1. **Guardar** el script
2. **Redesplegar** el Web App (nueva versión)
3. Actualizar el HTML del formulario

---

## 📊 Obtener Candidatos para Fase 2

### Método Manual:

1. Ejecuta: **⭐ Premiaciones AMPI > 📊 Analizar Resultados Fase 1**
2. Abre hoja: **"Resultados Fase 1"**
3. Para cada categoría, copia los Top 5 nombres
4. Pégalos en el HTML del formulario (como en el ejemplo arriba)

### Método Automático (Script Avanzado):

Agrega esta función en `Analysis.gs`:

```javascript
/**
 * Genera código HTML para Fase 2 automáticamente
 */
function generatePhase2HTML() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sourceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.FASE1);

  if (!sourceSheet) {
    SpreadsheetApp.getUi().alert('No hay datos de Fase 1');
    return;
  }

  const data = sourceSheet.getDataRange().getValues();
  let htmlOutput = '';

  for (let catIndex = 0; catIndex < CONFIG.CATEGORIAS.length; catIndex++) {
    const colIndex = 5 + catIndex;
    const categoryName = CONFIG.CATEGORIAS[catIndex];
    const categoryDesc = getCategoryDescription(catIndex); // Función auxiliar

    // Contar votos
    const voteCounts = countVotes(data, colIndex);
    const sortedVotes = Object.entries(voteCounts).sort((a, b) => b[1] - a[1]);
    const top5 = sortedVotes.slice(0, 5);

    // Generar HTML para esta categoría
    htmlOutput += `
<!-- Categoría ${catIndex + 1} -->
<div>
    <label for="cat${catIndex + 1}">
        ${catIndex + 1}. ${categoryName}
        <span class="block font-normal text-[14px] text-edgray">${categoryDesc}</span>
    </label>
    <select name="cat${catIndex + 1}" id="cat${catIndex + 1}"
            class="border border-[#ECECEC] h-[50px] px-[20px] rounded-[4px] w-full focus:outline-none focus:border-edpurple">
        <option value="">-- Selecciona un candidato --</option>\n`;

    // Agregar opciones
    top5.forEach(([name, votes]) => {
      htmlOutput += `        <option value="${name}">${name} (${votes} votos)</option>\n`;
    });

    htmlOutput += `    </select>
</div>

`;
  }

  // Crear documento con el HTML
  const doc = DocumentApp.create('HTML Fase 2 - Premiaciones AMPI');
  doc.getBody().setText(htmlOutput);

  const url = doc.getUrl();
  SpreadsheetApp.getUi().alert('HTML generado!\n\nAbre este documento y copia el código:\n' + url);
}

function getCategoryDescription(index) {
  const descriptions = [
    'Sabe de todo y te lo sustenta',
    'Conoce a todos y todos lo conocen',
    'Todo lo sube a redes',
    'Siempre va a los open houses apoyando a sus colegas',
    'Nunca llega tarde',
    'El asesor o asesora con mejor estilo',
    'La persona más amable y carismática',
    'El asesor más guapo',
    'La asesora más guapa',
    'Ese asesor que nadie conocía el año pasado y hoy todos sabemos quién es'
  ];
  return descriptions[index] || '';
}
```

**Uso:**
1. Agrega esta función a `Analysis.gs`
2. En el menú, agrega: **"🔄 Generar HTML Fase 2"**
3. Ejecuta la función
4. Copia el HTML generado automáticamente

---

## ✅ Checklist de Transición entre Fases

### Al Finalizar Fase 1:

- [ ] Cerrar formulario web (quitar del servidor)
- [ ] Ejecutar: **Analizar Resultados Fase 1**
- [ ] Revisar resultados y determinar Top 5/10 por categoría
- [ ] Hacer backup del Spreadsheet
- [ ] Cambiar `FASE_ACTUAL: 2` en Code.gs
- [ ] Redesplegar Web App (nueva implementación)
- [ ] Actualizar index.html con dropdowns
- [ ] Probar formulario Fase 2 con datos de prueba
- [ ] Publicar formulario Fase 2
- [ ] Comunicar nueva fase a votantes

### Al Finalizar Fase 2:

- [ ] Cerrar formulario Fase 2
- [ ] Ejecutar: **Analizar Resultados Fase 2**
- [ ] Determinar Top 3 finalistas
- [ ] Hacer backup del Spreadsheet
- [ ] Cambiar `FASE_ACTUAL: 3` en Code.gs
- [ ] Redesplegar Web App
- [ ] Actualizar HTML con solo 3 opciones
- [ ] Agregar diseño especial "final"
- [ ] Probar formulario Fase 3
- [ ] Publicar formulario Fase 3
- [ ] Comunicar votación final

### Al Finalizar Fase 3:

- [ ] Cerrar votación definitivamente
- [ ] Ejecutar: **Analizar Resultados Fase 3**
- [ ] Revisar hoja **"Ganadores Finales"**
- [ ] Verificar ganadores
- [ ] Hacer backup final
- [ ] Preparar presentación para ceremonia
- [ ] Exportar a PDF para imprimir
- [ ] ¡Celebrar! 🎉

---

## 🎨 Mejoras Opcionales para Fase 3

### Agregar Animaciones:

```html
<style>
.winner-option {
    transition: all 0.3s ease;
}

.winner-option:hover {
    transform: scale(1.02);
    background: linear-gradient(to right, #fef3c7, #fde68a);
}

select option:checked {
    background: gold !important;
}
</style>
```

### Contador Regresivo:

```html
<div class="bg-yellow-100 border-2 border-yellow-400 p-4 rounded-lg mb-6">
    <p class="text-center font-bold text-xl">
        ⏰ La votación cierra en: <span id="countdown"></span>
    </p>
</div>

<script>
// Countdown hasta la fecha de cierre
const deadline = new Date('2025-12-01T23:59:59').getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = deadline - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('countdown').textContent =
        `${days}d ${hours}h ${minutes}m`;
}, 1000);
</script>
```

---

## 📝 Notas Importantes

1. **Tiempo entre fases:** Deja al menos 1-2 días para análisis y actualización
2. **Comunicación:** Informa claramente las fechas de cada fase
3. **Testing:** Siempre prueba con datos ficticios antes de publicar
4. **Backup:** Haz copias del Spreadsheet antes de cada análisis
5. **Transparencia:** Considera compartir resultados parciales (sin nombres)

---

**¡Con estos ejemplos podrás adaptar fácilmente el formulario para las Fases 2 y 3! 🚀**
