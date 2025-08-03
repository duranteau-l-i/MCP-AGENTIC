import { Test, TestingModule } from '@nestjs/testing';
import { McpClientController } from './mcp-client.controller';
import { McpClientService } from './mcp-client.service';

describe('McpClientController', () => {
  let mcpClientController: McpClientController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [McpClientController],
      providers: [McpClientService],
    }).compile();

    mcpClientController = app.get<McpClientController>(McpClientController);
  });

  describe('root', () => {
    it('should return "Hello World! - MCP Client is running"', () => {
      expect(mcpClientController.getHello()).toBe(
        'Hello World! - MCP Client is running',
      );
    });
  });
});
