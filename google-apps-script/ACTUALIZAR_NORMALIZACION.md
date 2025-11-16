# ✅ Actualización Aplicada: Normalización de Nombres
## Guía de Actualización para Google Apps Script

---

## 🎯 ¿Qué se actualizó?

He modificado el archivo `Analysis.gs` para que ahora **unifique automáticamente** nombres similares:

### Antes de la actualización:
```
"Maffer" → 15 votos
"MAFFER" → 8 votos
"maffer" → 5 votos
"María Fernanda" → 12 votos
"maria fernanda" → 7 votos

Total: 5 candidatos diferentes
```

### Después de la actualización:
```
Maffer → 28 votos (unificó: Maffer + MAFFER + maffer)
María Fernanda → 19 votos (unificó: María Fernanda + maria fernanda)

Total: 2 candidatos
```

---

## 🚀 Cómo Actualizar tu Google Apps Script

### Paso 1: Abre tu Google Spreadsheet
Ve al spreadsheet de Premiaciones AMPI 2025

### Paso 2: Abre Apps Script
**Extensiones** → **Apps Script**

### Paso 3: Abre el archivo Analysis.gs
Haz clic en **Analysis.gs** en el panel izquierdo

### Paso 4: Busca la función countVotes
- Presiona **Ctrl + F** (o Cmd + F en Mac)
- Busca: `function countVotes`
- Debería llevarte a la línea ~297

### Paso 5: Reemplaza todo el código
1. **Selecciona TODO el contenido** del archivo Analysis.gs actual (Ctrl + A)
2. **Bórralo**
3. **Copia y pega** el contenido del archivo actualizado `Analysis.gs`

**Archivo actualizado:** `C:\Users\Administrator\Desktop\Form Premiaciones\google-apps-script\Analysis.gs`

### Paso 6: Guarda
- Presiona **Ctrl + S** (o el icono de disco)
- Espera a que diga "Guardado"

---

## 🧪 Probar la Actualización

### Opción A: Con datos de prueba

1. En el Spreadsheet, ve al menú: **⭐ Premiaciones AMPI**
2. Click en: **📊 Analizar Resultados Fase 1**
3. Abre la hoja **"Resultados Fase 1"**
4. Verifica que los nombres duplicados ahora estén unificados

### Opción B: Crear datos de prueba manualmente

1. En la hoja **"Votaciones Fase 1"**, agrega filas de prueba:
   ```
   Nombre: Test User 1
   Email: test1@test.com
   Teléfono: 1111111111
   Cat 1: Juan Pérez
   Cat 2: María García
   ```

2. Agrega otra fila con variaciones:
   ```
   Nombre: Test User 2
   Email: test2@test.com
   Teléfono: 2222222222
   Cat 1: JUAN PEREZ (mayúsculas)
   Cat 2: maria garcia (minúsculas)
   ```

3. Ejecuta: **📊 Analizar Resultados Fase 1**

4. En **"Resultados Fase 1"**, deberías ver:
   ```
   Categoría 1: Biblioteca Inmobiliaria
   Juan Pérez - 2 votos (unificó las variaciones)

   Categoría 2: RP de la Bahía
   María García - 2 votos (unificó las variaciones)
   ```

---

## 📊 Ejemplos de Unificación

La normalización ahora detecta y unifica:

| Variaciones Escritas | Se Unifican Como |
|---------------------|------------------|
| Maffer, MAFFER, maffer | Maffer (primera versión) |
| María Fernández, maria fernandez, MARÍA FERNÁNDEZ | María Fernández |
| Juan  Pérez (doble espacio), Juan Perez, juan pérez | Juan Pérez |
| José Luis, jose luis, JOSE LUIS | José Luis |
| Ana María, ANA MARIA, ana maria | Ana María |

**IMPORTANTE:**
- ❌ "Maffer" y "María Fernanda" NO se unifican (son nombres diferentes)
- ❌ "Juan" y "Juan Pérez" NO se unifican (uno es incompleto)
- ❌ "José" y "José Luis" NO se unifican (apodos vs nombre completo)

---

## 🔍 Cómo Funciona

### La función normalizeString hace:

1. **Minúsculas:** "JUAN" → "juan"
2. **Sin acentos:** "José" → "jose"
3. **Sin espacios extra:** "Juan  Pérez" → "juan perez"
4. **Sin puntuación:** "María." → "maria"

### Luego countVotes:

1. Normaliza cada voto antes de contar
2. Agrupa votos con la misma normalización
3. Muestra el resultado con el **primer nombre original** que apareció

**Ejemplo:**
```
Votos recibidos (en orden):
1. "María Fernández" → normalizado: "maria fernandez"
2. "MARIA FERNANDEZ" → normalizado: "maria fernandez" (igual!)
3. "maria fernández" → normalizado: "maria fernandez" (igual!)

Resultado mostrado:
"María Fernández" - 3 votos
(Se muestra la primera versión que llegó)
```

---

## ❓ Preguntas Frecuentes

### ¿Se pierden datos con esta actualización?
**NO.** Los datos originales en "Votaciones Fase 1" NO se modifican. Solo cambia cómo se analizan y cuentan.

### ¿Puedo deshacer esto?
**SÍ.** Puedes volver a la versión anterior copiando el código original (haz backup antes).

### ¿Afecta a las Fases 2 y 3?
**SÍ, positivamente.** Las 3 fases usan la misma función `countVotes`, así que todas se benefician.

### ¿Qué pasa si dos personas diferentes tienen nombres muy similares?
La normalización básica solo unifica si son **exactamente iguales** después de normalizar. Ejemplos:
- ✅ "Juan Pérez" = "juan perez" (se unifican)
- ❌ "Juan Pérez" ≠ "Juan García" (NO se unifican)
- ❌ "Roberto" ≠ "Roberta" (NO se unifican)

### ¿Cómo manejo apodos vs nombres reales?
Para eso existe la **Opción 3: Consolidación Manual**. Después del análisis automático:
1. Ejecuta: **🔄 Generar Hoja de Consolidación** (si agregas esa función)
2. Edita manualmente qué nombres consolidar
3. Por ejemplo, unificar "Maffer" → "María Fernanda"

---

## 📋 Checklist de Actualización

- [ ] Abrí Google Apps Script
- [ ] Encontré el archivo Analysis.gs
- [ ] Reemplacé el código completo
- [ ] Guardé el archivo (Ctrl + S)
- [ ] Recargué el Spreadsheet (F5)
- [ ] Ejecuté "Analizar Resultados Fase 1"
- [ ] Verifiqué que los nombres se unifican correctamente
- [ ] Eliminé datos de prueba (si agregué)

---

## 🎉 ¡Listo!

Ahora tu sistema de votaciones tiene **normalización automática de nombres**.

**Beneficios:**
- ✅ Menos candidatos duplicados
- ✅ Conteo más preciso
- ✅ Resultados más limpios
- ✅ Menos trabajo manual

**Próximos pasos:**
1. Monitorea los resultados durante la Fase 1
2. Si ves nombres que deberían unificarse pero no lo hacen (ej: apodos), usa la Consolidación Manual
3. Para Fases 2 y 3, usa dropdowns → ¡problema completamente resuelto!

---

## 🆘 ¿Problemas?

### Error: "normalizeString is not defined"
**Causa:** No se copió completa la función
**Solución:** Asegúrate de copiar TODO el archivo Analysis.gs, incluyendo la función normalizeString al final

### Los nombres aún no se unifican
**Causa:** No guardaste o no recargaste
**Solución:**
1. Verifica que guardaste en Apps Script
2. Recarga el Spreadsheet (F5)
3. Vuelve a ejecutar el análisis

### Error al ejecutar el análisis
**Causa:** Error de sintaxis al copiar
**Solución:**
1. Ve a Apps Script > Ejecuciones
2. Ve el error específico
3. Copia de nuevo TODO el archivo completo

---

**Si necesitas ayuda, revisa el archivo:** `SOLUCION_NOMBRES_DUPLICADOS.md`

---

_Actualización aplicada: Noviembre 2025_
_Sistema: Premiaciones AMPI Riviera Nayarit 2025_
