# 📊 Sistema de Votaciones AMPI Riviera Nayarit 2025
## Google Apps Script - Documentación Completa

---

## 🎯 Descripción General

Sistema de votación en 3 fases para las Premiaciones AMPI Riviera Nayarit 2025, con validación de duplicados, análisis automático de resultados y determinación de ganadores.

### Fases del Sistema

```
FASE 1: Candidatos Iniciales
├── Votación abierta por las 10 categorías
├── Cada votante puede nombrar un candidato por categoría
└── Resultado: Top 10 candidatos más votados por categoría

FASE 2: Nominados
├── Votación sobre los Top 5 de cada categoría (de Fase 1)
├── Segunda ronda de votación
└── Resultado: Top 3 nominados finales por categoría

FASE 3: Ganadores
├── Votación final sobre los 3 nominados por categoría
├── Tercera y última ronda
└── Resultado: 1 ganador por categoría (10 ganadores totales)
```

---

## 🚀 Configuración Inicial

### Paso 1: Crear Google Spreadsheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea un nuevo spreadsheet
3. Nómbralo: **"Premiaciones AMPI 2025 - Sistema de Votaciones"**

### Paso 2: Configurar Apps Script

1. En el spreadsheet, ve a: **Extensiones > Apps Script**
2. Elimina el código por defecto
3. Crea dos archivos:
   - **Code.gs** → Copia el contenido de `Code.gs`
   - **Analysis.gs** → Copia el contenido de `Analysis.gs`

4. Guarda el proyecto con nombre: **"Premiaciones AMPI API"**

### Paso 3: Inicializar las Hojas

1. Recarga el Google Spreadsheet
2. Aparecerá un nuevo menú: **"⭐ Premiaciones AMPI"**
3. Ve a: **⭐ Premiaciones AMPI > 🔧 Inicializar Sheets**
4. Autoriza los permisos cuando lo solicite

Esto creará automáticamente:
- ✅ Votaciones Fase 1
- ✅ Votaciones Fase 2
- ✅ Votaciones Fase 3
- ✅ Log de Actividad

### Paso 4: Desplegar como Web App

1. En Apps Script, haz clic en **Implementar > Nueva implementación**
2. Selecciona tipo: **Aplicación web**
3. Configura:
   - **Ejecutar como:** Yo (tu email)
   - **Quién tiene acceso:** Cualquier persona
4. Haz clic en **Implementar**
5. **Copia la URL del Web App** (algo como: `https://script.google.com/macros/s/ABC123.../exec`)

### Paso 5: Actualizar el HTML

1. Abre `index.html`
2. Ve a la **línea 803**
3. Reemplaza la URL actual con tu URL del Web App:

```javascript
const response = await fetch('TU_URL_AQUI', {
```

---

## 📋 Estructura de Datos

### Hoja: Votaciones Fase 1

| Columna | Campo | Descripción |
|---------|-------|-------------|
| A | Timestamp | Fecha y hora del voto |
| B | Nombre | Nombre completo del votante |
| C | Agencia | Agencia o empresa |
| D | Email | Correo electrónico (validado para duplicados) |
| E | Teléfono | Teléfono (validado para duplicados) |
| F | Cat 1: Biblioteca Inmobiliaria | Voto categoría 1 |
| G | Cat 2: RP de la Bahía | Voto categoría 2 |
| H | Cat 3: Influencer del Ramo | Voto categoría 3 |
| I | Cat 4: Team Player del Año | Voto categoría 4 |
| J | Cat 5: Reloj Inglés | Voto categoría 5 |
| K | Cat 6: Más Fashion | Voto categoría 6 |
| L | Cat 7: Miss Simpatía | Voto categoría 7 |
| M | Cat 8: El más Guapo | Voto categoría 8 |
| N | Cat 9: La más Guapa | Voto categoría 9 |
| O | Cat 10: Revelación del Año | Voto categoría 10 |
| P | Fase | Número de fase (1, 2 o 3) |

---

## 🔧 Funcionalidades

### 1. Recepción de Votos

**Endpoint:** `doPost(e)`

- Recibe datos del formulario web
- Valida datos obligatorios (nombre, email, teléfono, agencia)
- Verifica duplicados por email y teléfono
- Guarda votación en la hoja correspondiente
- Registra actividad en el log

**Validaciones:**
- ✅ Email único por fase
- ✅ Teléfono único por fase
- ✅ Al menos 1 categoría votada
- ✅ Datos completos del votante

### 2. Prevención de Duplicados

**Función:** `checkDuplicate(email, phone, fase)`

- Busca en la hoja de la fase activa
- Compara email y teléfono
- Bloquea votaciones duplicadas

**Nota:** Para permitir múltiples votos de prueba, cambia en `Code.gs`:

```javascript
const CONFIG = {
  PREVENT_DUPLICATES: false, // Desactivar validación
  // ...
};
```

### 3. Análisis de Resultados

#### Fase 1: Candidatos Iniciales

**Menú:** ⭐ Premiaciones AMPI > 📊 Analizar Resultados Fase 1

Genera:
- Conteo de votos por categoría
- Top 10 candidatos más votados
- Porcentajes de votación
- Estadísticas generales

**Resultado:** Hoja "Resultados Fase 1"

#### Fase 2: Nominados

**Menú:** ⭐ Premiaciones AMPI > 📊 Analizar Resultados Fase 2

Genera:
- Top 5 nominados por categoría
- Conteo y porcentajes
- Comparativa de votos

**Resultado:** Hoja "Resultados Fase 2"

#### Fase 3: Ganadores Finales

**Menú:** ⭐ Premiaciones AMPI > 📊 Analizar Resultados Fase 3

Genera:
- **1 ganador por categoría**
- 10 ganadores totales
- Estadísticas finales
- Formato de ceremonia (dorado para ganadores)

**Resultado:** Hoja "Ganadores Finales"

---

## 🔄 Flujo de Trabajo por Fase

### FASE 1: Recolección de Candidatos

**1. Preparación:**
```javascript
// En Code.gs, verificar:
const CONFIG = {
  FASE_ACTUAL: 1, // ✅ Fase 1 activa
  PREVENT_DUPLICATES: true, // ✅ Prevenir duplicados
};
```

**2. Activar el formulario:**
- Publica el formulario web
- Los votantes envían sus nominaciones
- Sistema guarda en "Votaciones Fase 1"

**3. Cerrar votación:**
- Desactiva el formulario (cambia fase en config)
- Ejecuta: **📊 Analizar Resultados Fase 1**

**4. Determinar candidatos:**
- Revisa "Resultados Fase 1"
- Selecciona Top 5-10 por categoría
- Prepara formulario para Fase 2

---

### FASE 2: Definir Nominados

**1. Preparación:**
```javascript
const CONFIG = {
  FASE_ACTUAL: 2, // ✅ Cambiar a Fase 2
};
```

**2. Actualizar formulario web:**
- Modifica `index.html` para mostrar solo candidatos seleccionados
- Puede ser dropdown/select en lugar de texto libre
- Actualiza campo hidden `fase` a valor `2`

**3. Activar votación:**
- Publica formulario Fase 2
- Los votantes eligen entre candidatos preseleccionados

**4. Cerrar y analizar:**
- Ejecuta: **📊 Analizar Resultados Fase 2**
- Selecciona Top 3 nominados por categoría

---

### FASE 3: Elegir Ganadores

**1. Preparación:**
```javascript
const CONFIG = {
  FASE_ACTUAL: 3, // ✅ Cambiar a Fase 3
};
```

**2. Formulario final:**
- Muestra solo los 3 nominados por categoría
- Última votación

**3. Resultados finales:**
- Ejecuta: **📊 Analizar Resultados Fase 3**
- Genera hoja "Ganadores Finales"
- ¡Prepara la ceremonia! 🏆

---

## 📊 Análisis y Reportes

### Exportar Resultados

**Opción 1: Descargar como Excel**
1. Abre la hoja que deseas exportar
2. Archivo > Descargar > Microsoft Excel

**Opción 2: Descargar como PDF**
1. Abre la hoja que deseas exportar
2. Archivo > Descargar > PDF
3. Configura orientación y tamaño de página

**Opción 3: Compartir el Spreadsheet**
- Haz clic en "Compartir"
- Agrega emails de organizadores
- Establece permisos (ver o editar)

### Log de Actividad

Todas las acciones quedan registradas en la hoja **"Log de Actividad"**:
- Timestamp
- Acción realizada
- Detalles

Para limpiar el log:
- **⭐ Premiaciones AMPI > 🗑️ Limpiar Log**

---

## 🛠️ Configuración Avanzada

### Cambiar Número de Candidatos por Fase

En `Analysis.gs`, modifica:

```javascript
// Fase 1 - Top 10 candidatos
const topCandidates = sortedVotes.slice(0, 10);

// Fase 2 - Top 5 nominados
const topCandidates = sortedVotes.slice(0, 5);
```

### Personalizar Colores

```javascript
// En createVotationSheet():
headerRange.setBackground('#6B46C1'); // Purple AMPI
headerRange.setFontColor('#FFFFFF'); // Blanco
```

### Deshabilitar Validación de Duplicados

Para testing o permitir votos múltiples:

```javascript
const CONFIG = {
  PREVENT_DUPLICATES: false, // ⚠️ Desactivar solo para pruebas
};
```

---

## 🔒 Seguridad y Privacidad

### Datos Protegidos
- Solo tú (propietario del spreadsheet) puedes ver los datos
- El Web App ejecuta bajo tu autoridad
- Los votantes NO pueden acceder al spreadsheet

### Validaciones Implementadas
✅ Email único por fase
✅ Teléfono único por fase
✅ Datos obligatorios validados
✅ Sanitización de inputs
✅ Logging de todas las acciones

### Recomendaciones
- NO compartas el link del spreadsheet públicamente
- Mantén privado el URL del Web App (solo en tu sitio web)
- Revisa periódicamente el Log de Actividad
- Haz backups del spreadsheet antes de cada análisis

---

## 🐛 Solución de Problemas

### Error: "Ya has votado anteriormente"

**Causa:** Email o teléfono duplicado

**Solución:**
1. Verifica en la hoja si efectivamente ya votó
2. Si es error, elimina la fila duplicada manualmente
3. O desactiva temporalmente `PREVENT_DUPLICATES`

### Error: "Faltan datos obligatorios"

**Causa:** Campos requeridos vacíos

**Solución:**
- Verifica que el formulario envíe: `name`, `email`, `phone`, `agency`
- Revisa la consola del navegador (F12) para ver datos enviados

### Error: "Error en el servidor"

**Causa:** Error en el script de Apps Script

**Solución:**
1. Ve a Apps Script > Ejecuciones
2. Revisa el error específico
3. Verifica que las hojas existan
4. Checa el Log de Actividad

### El formulario no envía datos

**Solución:**
1. Verifica que la URL del Web App esté correcta en `index.html`
2. Asegúrate de que el Web App esté implementado como "Cualquier persona"
3. Revisa la consola del navegador (F12) para errores de CORS

---

## 📞 Soporte

Para problemas técnicos:
1. Revisa el **Log de Actividad** en el spreadsheet
2. Verifica **Ejecuciones** en Apps Script
3. Consulta esta documentación
4. Contacta al administrador del sistema

---

## 📝 Changelog

### v1.0 - 2025-01-14
- ✅ Sistema de votación 3 fases
- ✅ Validación de duplicados
- ✅ Análisis automático de resultados
- ✅ Menú personalizado
- ✅ Log de actividad
- ✅ Documentación completa

---

## 🎓 Categorías de Premiación

1. 📚 **Biblioteca Inmobiliaria** - Sabe de todo y te lo sustenta
2. 🤝 **RP de la Bahía** - Conoce a todos y todos lo conocen
3. 📱 **Influencer del Ramo** - Todo lo sube a redes
4. 👥 **Team Player del Año** - Siempre va a los open houses
5. ⏰ **Reloj Inglés** - Nunca llega tarde
6. 👗 **Más Fashion** - El mejor estilo de AMPI
7. 😊 **Miss Simpatía** - La persona más amable
8. 🕺 **El más Guapo** - El asesor más guapo
9. 💃 **La más Guapa** - La asesora más guapa
10. ⭐ **Revelación del Año** - El asesor que todos ahora conocen

---

**¡Celebremos el talento inmobiliario de AMPI Riviera Nayarit! 🎉**
