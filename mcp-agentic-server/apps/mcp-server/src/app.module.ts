import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { McpModule } from '@rekog/mcp-nest';
import * as z from 'zod';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { EmployeeModule } from './employee/employee.module';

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

      sseEndpoint: 'sse',
      messagesEndpoint: 'messages',
      mcpEndpoint: 'mcp',
    }),
    EmployeeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
