import { Module } from '@nestjs/common';

import * as z from 'zod';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { McpClientModule } from './client/mcp-client-llm/mcp-client-llm.module';
import { OllamaModule } from './llm/ollama/ollama.module';
import { ConfigModule } from '@nestjs/config';
import { McpClientController } from './client/mcp-client-llm/mcp-client-llm.controller';
import { McpClientAgentController } from './client/mcp-client-agent/mcp-client-agent.controller';
import { McpClientAgentModule } from './client/mcp-client-agent/mcp-client-agent.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (config: Record<string, any>) => {
        const envs = z.object({
          PORT: z.number().default(3020),
        });

        envs.parse(config);

        return config;
      },
    }),
    McpClientModule,
    OllamaModule,
    McpClientAgentModule,
  ],
  controllers: [AppController, McpClientController, McpClientAgentController],
  providers: [AppService],
})
export class AppModule {}
