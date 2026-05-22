# 🔧 Setup Instructions

## OpenAI API Key Configuration

Para usar la funcionalidad de evaluación por voz con IA, necesitas configurar tu API key de OpenAI.

### Opción 1: Copiar desde Railway (AntonioSilvanBack)

Si ya tienes el proyecto AntonioSilvanBack desplegado en Railway:

1. Ve a [Railway Dashboard](https://railway.app/dashboard)
2. Selecciona tu proyecto "AntonioSilvanBack"
3. Click en la pestaña **"Variables"**
4. Busca `OPENAI_API_KEY`
5. Copia el valor (empieza con `sk-...`)

**Método rápido con script:**
```bash
# Ejecuta el script de configuración
./setup-api-key.sh

# Pega tu API key cuando te lo pida
```

### Opción 2: Crear nueva API Key

1. Ve a [OpenAI Platform](https://platform.openai.com/api-keys)
2. Inicia sesión con tu cuenta
3. Click en "Create new secret key"
4. Copia la clave (empieza con `sk-...`)

### Configuración

1. Abre el archivo `.env.local` en la raíz del proyecto
2. Pega tu API key:

```env
OPENAI_API_KEY=sk-tu-clave-aqui
```

3. Guarda el archivo
4. Reinicia el servidor de desarrollo:

```bash
npm run dev
```

## ✅ Verificación

Para verificar que la API key funciona:

1. Ve a Study Mode
2. Selecciona cualquier sección
3. Click en "Practice Questions"
4. Click en "🎤 Practice with Voice" en cualquier pregunta
5. Graba una respuesta y click en "Get Feedback"
6. Si funciona, verás la evaluación con puntuación y feedback

## 🎯 Requisito de Puntuación

**IMPORTANTE**: Necesitas obtener **8 o más puntos** para marcar una pregunta como completada.

- ✅ Score 8-10: Pregunta marcada como completa automáticamente
- ⚠️ Score 0-7: Debes intentarlo de nuevo hasta obtener 8+

## 🔒 Seguridad

- El archivo `.env.local` está en `.gitignore` y NO se subirá a GitHub
- Nunca compartas tu API key públicamente
- Si accidentalmente expones tu clave, revócala inmediatamente en OpenAI Platform

## 💰 Costos

- La evaluación usa GPT-4o-mini (modelo económico)
- Costo aproximado: ~$0.001 por evaluación
- Con $5 de crédito puedes hacer ~5000 evaluaciones

## ❓ Problemas Comunes

### "Failed to evaluate answer"
- Verifica que la API key esté correctamente configurada en `.env.local`
- Asegúrate de que la clave empiece con `sk-`
- Reinicia el servidor después de añadir la clave

### "Speech recognition not supported"
- Usa Chrome, Edge o Safari (navegadores compatibles)
- Da permisos de micrófono cuando te lo pida el navegador

### La transcripción no funciona
- Verifica los permisos del micrófono en tu navegador
- Habla claramente y en inglés
- Asegúrate de que el micrófono esté funcionando
