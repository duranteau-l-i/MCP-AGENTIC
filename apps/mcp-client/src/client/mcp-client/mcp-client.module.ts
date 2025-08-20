import { Module } from '@nestjs/common';

import { McpClientService } from './mcp-client.service';
import { McpClientController } from './mcp-client.controller';
import { OllamaModule } from '../../llm/ollama/ollama.module';

@Module({
  imports: [OllamaModule],
  controllers: [McpClientController],
  providers: [McpClientService],
  exports: [McpClientService],
})
export class McpClientModule {}
