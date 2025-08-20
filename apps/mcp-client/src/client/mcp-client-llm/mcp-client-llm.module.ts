import { Module } from '@nestjs/common';

import { McpClientService } from './mcp-client-llm.service';
import { McpClientController } from './mcp-client-llm.controller';
import { OllamaModule } from '../../llm/ollama/ollama.module';

@Module({
  imports: [OllamaModule],
  controllers: [McpClientController],
  providers: [McpClientService],
  exports: [McpClientService],
})
export class McpClientModule {}
