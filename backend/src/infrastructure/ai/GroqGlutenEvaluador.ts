import Groq from 'groq-sdk';
import type { IGlutenEvaluador, ResultadoGluten } from '../../domain/IGlutenEvaluador';

const SYSTEM_PROMPT = `Eres un experto en dietas sin gluten y enfermedad celíaca.
Dado el nombre y descripción de un plato, evalúa si es seguro para una persona celíaca estricta.
Responde ÚNICAMENTE con un objeto JSON válido con esta estructura exacta:
{
  "seguro": boolean,
  "nivel": "seguro" | "dudoso" | "peligroso",
  "explicacion": string (máximo 2 frases, en español)
}
- "seguro": true si el plato es libre de gluten sin riesgo de contaminación cruzada
- "nivel": "seguro" si no hay gluten ni riesgo, "dudoso" si hay ingredientes ambiguos o posible contaminación cruzada, "peligroso" si contiene gluten claramente
- No incluyas texto fuera del JSON.`;

export class GroqGlutenEvaluador implements IGlutenEvaluador {
  private readonly client: Groq;

  constructor(apiKey: string) {
    this.client = new Groq({ apiKey });
  }

  async evaluar(plato: string, descripcion?: string): Promise<ResultadoGluten> {
    const userContent = descripcion
      ? `Plato: ${plato}\nDescripción: ${descripcion}`
      : `Plato: ${plato}`;

    const completion = await this.client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userContent },
      ],
      response_format: { type: 'json_object' },
    });

    console.log(completion.choices[0].message)

    const text = completion.choices[0].message.content ?? ''; // content gets the json
    const parsed = JSON.parse(text) as ResultadoGluten;
    return parsed;
  }
}
