import { Module } from '@nestjs/common';

import * as z from 'zod';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { McpClientModule } from './client/mcp-client/mcp-client.module';
import { AiService } from './ai/ai/ai.service';
import { AiModule } from './ai/ai/ai.module';
import { ConfigModule } from '@nestjs/config';
import { McpClientController } from './client/mcp-client/mcp-client.controller';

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
    AiModule,
  ],
  controllers: [AppController, McpClientController],
  providers: [AppService, AiService],
})
export class AppModule {}
