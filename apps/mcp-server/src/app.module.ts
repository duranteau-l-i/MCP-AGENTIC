import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { McpModule } from '@rekog/mcp-nest';
import * as z from 'zod';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { EmployeeModule } from './resources/employee/employee.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (config: Record<string, any>) => {
        const envs = z.object({
          PORT: z.number().default(3010),
        });

        envs.parse(config);

        return config;
      },
    }),
    McpModule.forRoot({
      name: 'my-mcp-server',
      version: '1.0.0',
      // transport: [
      // McpTransportType.SSE,
      // McpTransportType.STREAMABLE_HTTP,
      // McpTransportType.STDIO,
      // ],
      // sseEndpoint: 'sse',
      // messagesEndpoint: 'messages',
      mcpEndpoint: 'mcp',
      // guards: [],
      // decorators: [],
      // streamableHttp: {
      //   enableJsonResponse: false,
      //   sessionIdGenerator: () => randomUUID(),
      //   statelessMode: false,
      // },
      // sse: {
      //   pingEnabled: true,
      //   pingIntervalMs: 30000,
      // },
    }),
    EmployeeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
