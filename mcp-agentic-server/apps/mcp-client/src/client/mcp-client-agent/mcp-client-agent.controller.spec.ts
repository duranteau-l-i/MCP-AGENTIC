import { Test, TestingModule } from '@nestjs/testing';
import { McpClientAgentController } from './mcp-client-agent.controller';

describe('McpClientAgentController', () => {
  let controller: McpClientAgentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [McpClientAgentController],
    }).compile();

    controller = module.get<McpClientAgentController>(McpClientAgentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
