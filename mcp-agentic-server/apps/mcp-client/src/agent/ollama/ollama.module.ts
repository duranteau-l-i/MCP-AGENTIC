import { Module } from '@nestjs/common';

import { AgentOllamaService } from './ollama.service';

@Module({
  providers: [AgentOllamaService],
  exports: [AgentOllamaService],
})
export class AgentOllamaModule {}
