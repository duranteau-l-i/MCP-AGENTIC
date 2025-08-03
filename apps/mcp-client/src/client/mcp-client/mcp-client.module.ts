import { Module } from '@nestjs/common';

import { McpClientService } from './mcp-client.service';
import { McpClientController } from './mcp-client.controller';
import { AiModule } from '../../ai/ai/ai.module';

@Module({
  imports: [AiModule],
  controllers: [McpClientController],
  providers: [McpClientService],
  exports: [McpClientService],
})
export class McpClientModule {
  // static register(): DynamicModule {
  //   return {
  //     module: McpClientModule,
  //     controllers: [McpClientController],
  //     providers: [McpClientService],
  //     exports: [McpClientService],
  //   };
  // }
}
