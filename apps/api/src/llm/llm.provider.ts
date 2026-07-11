export const LLM_PROVIDER = Symbol('LLM_PROVIDER');

// Minimal subset of the JSON Schema vocabulary supported by Gemini's
// structured-output mode. Kept provider-agnostic so a future provider
// swap only touches gemini.provider.ts.
export interface JsonSchema {
  type: 'object' | 'array' | 'string' | 'number' | 'boolean';
  description?: string;
  enum?: string[];
  items?: JsonSchema;
  properties?: Record<string, JsonSchema>;
  required?: string[];
}

export interface StructuredGenerationOptions<T> {
  system: string;
  input: unknown;
  schema: JsonSchema;
  __resultType?: T;
}

export interface TextGenerationOptions {
  system: string;
  input: unknown;
}

export interface LlmProvider {
  generateStructured<T>(opts: StructuredGenerationOptions<T>): Promise<T>;
  generateText(opts: TextGenerationOptions): Promise<string>;
}
