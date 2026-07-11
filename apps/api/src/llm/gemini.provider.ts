import { ApiError, GoogleGenAI, Type, type Schema } from '@google/genai';
import { HttpException, HttpStatus, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type {
  JsonSchema,
  LlmProvider,
  StructuredGenerationOptions,
  TextGenerationOptions,
} from './llm.provider';

function toGeminiSchema(schema: JsonSchema): Schema {
  return {
    type: Type[schema.type.toUpperCase() as keyof typeof Type],
    description: schema.description,
    enum: schema.enum,
    items: schema.items ? toGeminiSchema(schema.items) : undefined,
    properties: schema.properties
      ? Object.fromEntries(Object.entries(schema.properties).map(([k, v]) => [k, toGeminiSchema(v)]))
      : undefined,
    required: schema.required,
  };
}

@Injectable()
export class GeminiProvider implements LlmProvider {
  private readonly logger = new Logger(GeminiProvider.name);
  private readonly client: GoogleGenAI;
  private readonly modelName: string;

  constructor(private readonly config: ConfigService) {
    this.client = new GoogleGenAI({ apiKey: this.config.getOrThrow<string>('GEMINI_API_KEY') });
    this.modelName = this.config.get<string>('GEMINI_MODEL', 'gemini-flash-latest');
  }

  async generateStructured<T>({ system, input, schema }: StructuredGenerationOptions<T>): Promise<T> {
    try {
      const result = await this.client.models.generateContent({
        model: this.modelName,
        contents: JSON.stringify(input),
        config: {
          systemInstruction: system,
          responseMimeType: 'application/json',
          responseSchema: toGeminiSchema(schema),
          // Disable "thinking" for structured output: this model's extended-reasoning
          // mode was leaking raw chain-of-thought / meta-commentary text into JSON
          // string fields even under a strict responseSchema. Off also cuts latency
          // and token spend, which matters on the free tier.
          thinkingConfig: { thinkingBudget: 0 },
        },
      });
      const text = result.text;
      if (!text) throw new Error('Empty response from Gemini');
      return JSON.parse(text) as T;
    } catch (err) {
      this.handleGenerationError(err);
    }
  }

  async generateText({ system, input }: TextGenerationOptions): Promise<string> {
    try {
      const result = await this.client.models.generateContent({
        model: this.modelName,
        contents: typeof input === 'string' ? input : JSON.stringify(input),
        config: {
          systemInstruction: system,
          thinkingConfig: { thinkingBudget: 0 },
        },
      });
      const text = result.text;
      if (!text) throw new Error('Empty response from Gemini');
      return text;
    } catch (err) {
      this.handleGenerationError(err);
    }
  }

  private handleGenerationError(err: unknown): never {
    // The client only ever sees a sanitized message, so log the real cause here —
    // otherwise a misconfigured key/model on a deployed host is undiagnosable.
    this.logger.error(
      err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      err instanceof Error ? err.stack : undefined,
    );

    // Gemini's free tier enforces requests-per-minute and requests-per-day caps
    // shared across every user of this app's single API key. Surface that
    // distinctly from other failures so users see an accurate, actionable message
    // instead of a generic error.
    if (err instanceof ApiError && err.status === 429) {
      throw new HttpException(
        'Monsoon Mitra is getting a lot of requests right now and has hit its free AI quota. Please try again in a minute.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    throw new ServiceUnavailableException('The AI assistant could not generate a response right now');
  }
}
