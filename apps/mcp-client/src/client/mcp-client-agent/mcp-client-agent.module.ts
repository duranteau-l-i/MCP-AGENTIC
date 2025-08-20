import { Module } from '@nestjs/common';
import { AgentOllamaModule } from '../../agent/ollama/ollama.module';
import { McpClientAgentController } from './mcp-client-agent.controller';
import { McpClientAgentService } from './mcp-client-agent.service';

@Module({
  imports: [AgentOllamaModule],
  controllers: [McpClientAgentController],
  providers: [McpClientAgentService],
  exports: [McpClientAgentService],
})
export class McpClientAgentModule {}
