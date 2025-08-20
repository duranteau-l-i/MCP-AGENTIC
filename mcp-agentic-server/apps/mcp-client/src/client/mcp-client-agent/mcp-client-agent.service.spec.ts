import { Test, TestingModule } from '@nestjs/testing';
import { McpClientAgentService } from './mcp-client-agent.service';

describe('McpClientAgentService', () => {
  let service: McpClientAgentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [McpClientAgentService],
    }).compile();

    service = module.get<McpClientAgentService>(McpClientAgentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
