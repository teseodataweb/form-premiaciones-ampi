# ⚡ Guía de Instalación Rápida
## Sistema de Votaciones AMPI 2025

---

## 📋 Checklist de Instalación (15 minutos)

### ☑️ Paso 1: Crear Spreadsheet (2 min)

1. Ve a: https://sheets.google.com
2. Crear nuevo documento
3. Nombre: **"Premiaciones AMPI 2025"**

---

### ☑️ Paso 2: Agregar Scripts (3 min)

1. **Extensiones** > **Apps Script**
2. Elimina el código por defecto
3. Copia y pega:
   - **Code.gs** → Todo el contenido de `Code.gs`
   - **Analysis.gs** (nuevo archivo) → Todo el contenido de `Analysis.gs`
4. **Guardar** (Ctrl + S)

---

### ☑️ Paso 3: Inicializar (2 min)

1. Cierra Apps Script
2. **Recarga** el Spreadsheet (F5)
3. Nuevo menú aparece: **⭐ Premiaciones AMPI**
4. Click en: **⭐ Premiaciones AMPI** > **🔧 Inicializar Sheets**
5. **Autoriza** los permisos cuando lo pida

✅ **Verás 4 hojas nuevas creadas:**
- Votaciones Fase 1
- Votaciones Fase 2
- Votaciones Fase 3
- Log de Actividad

---

### ☑️ Paso 4: Desplegar Web App (3 min)

1. Regresa a **Apps Script**
2. Click en **Implementar** > **Nueva implementación**
3. Selecciona: **⚙️** (ícono de configuración) > **Aplicación web**
4. Configura:
   ```
   Descripción: API Premiaciones AMPI 2025
   Ejecutar como: Yo
   Quién tiene acceso: Cualquier persona
   ```
5. Click **Implementar**
6. **COPIA LA URL** (ejemplo: `https://script.google.com/macros/s/ABC123.../exec`)

---

### ☑️ Paso 5: Conectar Formulario (5 min)

1. Abre **index.html**
2. Busca la **línea 803** (Ctrl + G)
3. Encuentra:
   ```javascript
   const response = await fetch('https://script.google.com/macros/s/AKfycbw...', {
   ```
4. **REEMPLAZA** con tu URL copiada:
   ```javascript
   const response = await fetch('TU_URL_AQUI', {
   ```
5. **Guarda** el archivo

---

## 🧪 Prueba el Sistema

1. Abre **index.html** en tu navegador
2. Llena el formulario con datos de prueba
3. Envía el formulario
4. Verifica en el Spreadsheet:
   - ✅ Datos en "Votaciones Fase 1"
   - ✅ Registro en "Log de Actividad"

---

## 📊 Analizar Resultados (cuando tengas votos)

1. En el Spreadsheet: **⭐ Premiaciones AMPI** > **📊 Analizar Resultados Fase 1**
2. Se crea hoja: **"Resultados Fase 1"** con conteo de votos
3. Revisa los más votados por categoría

---

## 🚨 Solución de Problemas Rápidos

| Problema | Solución |
|----------|----------|
| No aparece el menú "⭐ Premiaciones AMPI" | Recarga la página (F5) y espera 5 segundos |
| Error al enviar formulario | Verifica que copiaste la URL completa del Web App |
| "Faltan datos obligatorios" | Asegúrate de llenar: Nombre, Email, Teléfono, Agencia |
| "Ya has votado anteriormente" | Email o teléfono duplicado - verifica en la hoja |

---

## 🎬 ¿Listo para Producción?

### Checklist Final:

- [ ] Spreadsheet configurado
- [ ] Scripts instalados
- [ ] Web App desplegado
- [ ] URL actualizada en index.html
- [ ] Prueba de envío exitosa
- [ ] Validación de duplicados funcionando
- [ ] Análisis de resultados probado

### Activar Fase 1:

```javascript
// En Code.gs, verifica:
const CONFIG = {
  FASE_ACTUAL: 1,              // ✅ Fase 1 activa
  PREVENT_DUPLICATES: true,    // ✅ Prevenir votos duplicados
};
```

---

## 📞 Soporte

- **Documentación completa:** Ver `README.md`
- **Log de errores:** Hoja "Log de Actividad" en el Spreadsheet
- **Ejecuciones:** Apps Script > Ejecuciones (ver errores detallados)

---

## 🎯 Próximos Pasos

1. **Publicar formulario:** Sube `index.html` a tu servidor web
2. **Compartir link:** Envía el link del formulario a los votantes
3. **Monitorear votos:** Revisa el Spreadsheet periódicamente
4. **Analizar resultados:** Cuando cierres la votación, ejecuta el análisis
5. **Fase 2:** Cuando termines Fase 1, actualiza `FASE_ACTUAL: 2` y repite

---

**¡Todo listo! El sistema está configurado y funcionando. 🎉**

**Siguiente:** Lee `README.md` para detalles completos sobre las 3 fases y análisis avanzado.
