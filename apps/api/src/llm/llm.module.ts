import { Module } from '@nestjs/common';
import { GeminiProvider } from './gemini.provider';
import { LLM_PROVIDER } from './llm.provider';

@Module({
  providers: [{ provide: LLM_PROVIDER, useClass: GeminiProvider }],
  exports: [LLM_PROVIDER],
})
export class LlmModule {}
