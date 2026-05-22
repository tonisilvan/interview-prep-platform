export interface InterviewAnswer {
  text: string;
  questionId: string;
  questionText: string;
  modelAnswer?: string;
}

export interface EvaluationResult {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  interviewReady: boolean;
}

export class InterviewScorer {
  /**
   * Evalúa una respuesta de entrevista según calibración 0-10
   * 
   * Calibración:
   * 0-2: Incorrecto o mayormente no relacionado
   * 3-4: Algunas palabras clave correctas pero poco claro o falta propósito principal
   * 5-6: Respuesta aceptable. Idea central correcta, comprensible pero profundidad limitada
   * 7-8: Respuesta fuerte. Definición clara, propósito, uso correcto, ejemplo y al menos un trade-off
   * 9-10: Respuesta excelente nivel senior. Precisa, estructurada, mejores prácticas, trade-offs, ejemplo real
   */
  evaluateAnswer(answer: InterviewAnswer): EvaluationResult {
    const analysis = this.analyzeAnswer(answer);
    const score = this.calculateScore(analysis);
    const feedback = this.generateFeedback(score, analysis);
    
    return {
      score,
      feedback,
      strengths: analysis.strengths,
      improvements: analysis.improvements,
      interviewReady: score >= 5
    };
  }

  private analyzeAnswer(answer: InterviewAnswer) {
    const text = answer.text.toLowerCase();
    const analysis = {
      hasCoreConcept: false,
      hasPurpose: false,
      hasUsage: false,
      hasExample: false,
      hasTradeOff: false,
      hasBestPractices: false,
      hasRealWorldContext: false,
      hasCommonMistakes: false,
      isClear: false,
      isCorrect: false,
      strengths: [] as string[],
      improvements: [] as string[]
    };

    // Detectar si la respuesta es correcta conceptualmente
    analysis.isCorrect = this.checkCorrectness(answer);
    
    // Detectar concepto central
    analysis.hasCoreConcept = this.hasCoreConcept(text, answer.questionId);
    
    // Detectar propósito/por qué existe el concepto
    analysis.hasPurpose = this.hasPurpose(text);
    
    // Detectar patrón de uso básico
    analysis.hasUsage = this.hasUsage(text);
    
    // Detectar ejemplo
    analysis.hasExample = this.hasExample(text);
    
    // Detectar trade-off o caveat
    analysis.hasTradeOff = this.hasTradeOff(text);
    
    // Detectar mejores prácticas
    analysis.hasBestPractices = this.hasBestPractices(text);
    
    // Detectar contexto real
    analysis.hasRealWorldContext = this.hasRealWorldContext(text);
    
    // Detectar errores comunes
    analysis.hasCommonMistakes = this.hasCommonMistakes(text);
    
    // Evaluar claridad
    analysis.isClear = this.isClear(text);

    // Generar fortalezas
    if (analysis.hasCoreConcept) analysis.strengths.push("Identifica el concepto central");
    if (analysis.hasPurpose) analysis.strengths.push("Explica el propósito");
    if (analysis.hasUsage) analysis.strengths.push("Menciona el uso básico");
    if (analysis.hasExample) analysis.strengths.push("Proporciona ejemplo");
    if (analysis.hasTradeOff) analysis.strengths.push("Menciona trade-offs");
    if (analysis.hasBestPractices) analysis.strengths.push("Incluye mejores prácticas");
    if (analysis.isClear) analysis.strengths.push("Respuesta clara");

    // Generar mejoras
    if (!analysis.isCorrect) analysis.improvements.push("Revisar concepto técnico");
    if (!analysis.hasCoreConcept) analysis.improvements.push("Definir el concepto principal");
    if (!analysis.hasPurpose) analysis.improvements.push("Explicar el propósito");
    if (!analysis.hasUsage) analysis.improvements.push("Mencionar cómo se usa");
    if (!analysis.hasExample && analysis.strengths.length > 0) analysis.improvements.push("Añadir ejemplo práctico");
    if (!analysis.hasTradeOff && analysis.strengths.length > 1) analysis.improvements.push("Mencionar trade-offs o limitaciones");

    return analysis;
  }

  private calculateScore(analysis: any): number {
    let score = 0;

    // 0-2: Incorrecto o mayormente no relacionado
    if (!analysis.isCorrect) {
      score = analysis.hasCoreConcept ? 2 : 0;
      return Math.min(score, 2);
    }

    // 3-4: Algunas palabras clave correctas pero poco claro
    if (analysis.hasCoreConcept && !analysis.hasPurpose && !analysis.hasUsage) {
      score = analysis.isClear ? 4 : 3;
      return score;
    }

    // 5-6: Respuesta aceptable. Idea central correcta, comprensible
    if (analysis.hasCoreConcept && (analysis.hasPurpose || analysis.hasUsage)) {
      score = analysis.isClear ? 6 : 5;
      
      // Bonificación por ejemplo
      if (analysis.hasExample) score += 1;
      
      return Math.min(score, 6);
    }

    // 7-8: Respuesta fuerte. Definición clara, propósito, uso, ejemplo, trade-off
    if (analysis.hasCoreConcept && analysis.hasPurpose && analysis.hasUsage && analysis.hasExample) {
      score = 7;
      
      if (analysis.hasTradeOff) score += 1;
      if (analysis.isClear) score += 0.5;
      
      return Math.min(score, 8);
    }

    // 9-10: Respuesta excelente nivel senior
    if (analysis.hasCoreConcept && analysis.hasPurpose && analysis.hasUsage && 
        analysis.hasExample && analysis.hasTradeOff && analysis.hasBestPractices) {
      score = 9;
      
      if (analysis.hasRealWorldContext) score += 0.5;
      if (analysis.hasCommonMistakes) score += 0.5;
      
      return Math.min(score, 10);
    }

    // Caso por defecto para respuestas buenas que no encajan perfectamente
    if (analysis.hasCoreConcept && analysis.hasPurpose && analysis.hasExample) {
      return 7;
    }

    return 6;
  }

  private generateFeedback(score: number, analysis: any): string {
    switch (true) {
      case score <= 2:
        return "La respuesta es incorrecta o no relacionada con el concepto. Necesitas revisar la definición fundamental.";
      
      case score <= 4:
        return "Mencionas algunas palabras clave correctas pero la explicación es confusa o falta el propósito principal. Sé más claro sobre qué es el concepto y para qué sirve.";
      
      case score <= 6:
        return analysis.strengths.length > 0 
          ? "Respuesta aceptable. Tienes la idea central correcta. " + 
            (analysis.improvements.length > 0 ? "Para mejorar: " + analysis.improvements.join(", ") + "." : "")
          : "La respuesta es básicamente correcta pero necesita más claridad y estructura.";
      
      case score <= 8:
        return "Buena respuesta. Explicas claramente el concepto con propósito y ejemplo. " +
          (analysis.hasTradeOff ? "Bien por mencionar trade-offs." : "Considera mencionar trade-offs o limitaciones.");
      
      case score <= 10:
        return "Excelente respuesta nivel senior. Demuestras comprensión profunda con mejores prácticas y contexto real.";
      
      default:
        return "Respuesta evaluada.";
    }
  }

  // Métodos de detección específicos
  private checkCorrectness(answer: InterviewAnswer): boolean {
    // Lógica simplificada - en producción esto sería más sofisticado
    const text = answer.text.toLowerCase();
    
    // Detectar patrones de respuestas incorrectas comunes
    const incorrectPatterns = [
      "i don't know",
      "no sé",
      "not sure",
      "never used",
      "nunca he usado"
    ];
    
    return !incorrectPatterns.some(pattern => text.includes(pattern));
  }

  private hasCoreConcept(text: string, questionId: string): boolean {
    // Simplificado - en producción usaría NLP o análisis semántico
    const questionKeywords = this.getQuestionKeywords(questionId);
    return questionKeywords.some(keyword => text.includes(keyword.toLowerCase()));
  }

  private hasPurpose(text: string): boolean {
    const purposePatterns = [
      "is used for", "purpose is", "helps to", "allows to", "enables",
      "se usa para", "el propósito es", "ayuda a", "permite"
    ];
    return purposePatterns.some(pattern => text.includes(pattern));
  }

  private hasUsage(text: string): boolean {
    const usagePatterns = [
      "you use", "how to use", "example of", "for example",
      "usas", "cómo usar", "por ejemplo"
    ];
    return usagePatterns.some(pattern => text.includes(pattern));
  }

  private hasExample(text: string): boolean {
    const examplePatterns = [
      "for example", "such as", "like", "instance",
      "por ejemplo", "como", "tal como"
    ];
    return examplePatterns.some(pattern => text.includes(pattern));
  }

  private hasTradeOff(text: string): boolean {
    const tradeOffPatterns = [
      "however", "but", "trade-off", "disadvantage", "drawback",
      "limitation", "con", "downside", "sin embargo", "pero"
    ];
    return tradeOffPatterns.some(pattern => text.includes(pattern));
  }

  private hasBestPractices(text: string): boolean {
    const bestPracticePatterns = [
      "best practice", "should", "recommend", "good practice",
      "mejor práctica", "deberías", "recomiendo"
    ];
    return bestPracticePatterns.some(pattern => text.includes(pattern));
  }

  private hasRealWorldContext(text: string): boolean {
    const contextPatterns = [
      "in production", "real world", "we use", "my experience",
      "en producción", "en el mundo real", "usamos"
    ];
    return contextPatterns.some(pattern => text.includes(pattern));
  }

  private hasCommonMistakes(text: string): boolean {
    const mistakePatterns = [
      "common mistake", "avoid", "be careful", "watch out",
      "error común", "evita", "cuidado con"
    ];
    return mistakePatterns.some(pattern => text.includes(pattern));
  }

  private isClear(text: string): boolean {
    // Simplificado - longitud mínima y estructura básica
    return text.length > 20 && text.split('.').length >= 2;
  }

  private getQuestionKeywords(questionId: string): string[] {
    // Simplificado - en producción tendría un mapa completo
    const keywordMap: Record<string, string[]> = {
      'agile-1': ['agile', 'team', 'work'],
      'java-1': ['java', 'platform', 'jvm'],
      'docker-1': ['docker', 'container', 'virtualization'],
      // ... más mapeos
    };
    
    return keywordMap[questionId] || [];
  }
}
