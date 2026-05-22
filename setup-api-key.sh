#!/bin/bash

echo "🔑 Interview Prep Platform - API Key Setup"
echo "=========================================="
echo ""
echo "Para usar la evaluación con IA, necesitas una API key de OpenAI."
echo ""
echo "Opciones:"
echo "1. Usar la misma clave que tienes en Railway para AntonioSilvanBack"
echo "2. Crear una nueva clave en https://platform.openai.com/api-keys"
echo ""
echo "Si ya tienes la clave, pégala a continuación:"
echo "(La clave debe empezar con 'sk-')"
echo ""
read -p "API Key: " api_key

if [[ $api_key == sk-* ]]; then
    echo "OPENAI_API_KEY=$api_key" > .env.local
    echo ""
    echo "✅ API Key configurada correctamente en .env.local"
    echo ""
    echo "Ahora reinicia el servidor:"
    echo "  npm run dev"
    echo ""
else
    echo ""
    echo "❌ Error: La API key debe empezar con 'sk-'"
    echo "Por favor, verifica la clave e intenta de nuevo."
    echo ""
fi
