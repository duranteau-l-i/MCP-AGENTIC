import { Injectable } from '@nestjs/common';

@Injectable()
export class McpClientService {
  getHello(): string {
    return 'Hello World! - MCP Client is running';
  }
}
