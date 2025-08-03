import { Controller, Get } from '@nestjs/common';
import { McpClientService } from './mcp-client.service';

@Controller()
export class McpClientController {
  constructor(private readonly mcpClientService: McpClientService) {}

  @Get()
  getHello(): string {
    return this.mcpClientService.getHello();
  }
}
