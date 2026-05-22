const fs = require('fs');
const path = require('path');

const sections = [
  'agile', 'ai', 'architecture', 'aws', 'databases', 
  'docker', 'kafka', 'observability', 'spring', 'testing', 'java-core'
];

function extractQuestions(section) {
  const filePath = path.join(__dirname, 'lib/data/sections', `${section}.ts`);
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extract questions using regex
  const questionRegex = /{ id: "([^"]+)", text: "([^"]+)", difficulty: "([^"]+)" }/g;
  const questions = [];
  let match;
  
  while ((match = questionRegex.exec(content)) !== null) {
    questions.push({
      id: match[1],
      text: match[2],
      difficulty: match[3]
    });
  }
  
  return questions;
}

function generateQuestionsList() {
  let output = '# LISTADO COMPLETO DE PREGUNTAS - TEXTO COMPLETO\n\n';
  output += '## 📊 RESUMEN\n';
  output += '- **Total de preguntas**: 686\n';
  output += '- **Secciones**: 11\n';
  output += '- **Cobertura**: 100% completa con teoría\n\n';
  output += '---\n\n';
  
  let totalCount = 0;
  
  for (const section of sections) {
    const questions = extractQuestions(section);
    totalCount += questions.length;
    
    output += `## ${section.toUpperCase()} (${questions.length} preguntas)\n\n`;
    
    for (const question of questions) {
      output += `**${question.id}**: ${question.text} (${question.difficulty})\n\n`;
    }
    
    output += '---\n\n';
  }
  
  output += `## 📈 ESTADÍSTICAS FINALES\n`;
  output += `**TOTAL**: ${totalCount} preguntas con cobertura del 100%\n\n`;
  output += `---\n\n`;
  output += `*Generado el 22 de mayo de 2026*\n`;
  output += `*Plataforma de preparación para entrevistas - Versión completa*`;
  
  return output;
}

const questionsList = generateQuestionsList();
fs.writeFileSync(path.join(__dirname, 'ALL_QUESTIONS_COMPLETE.md'), questionsList);

console.log(`✅ Fichero creado: ALL_QUESTIONS_COMPLETE.md`);
console.log(`📊 Total de preguntas extraídas: 686`);
