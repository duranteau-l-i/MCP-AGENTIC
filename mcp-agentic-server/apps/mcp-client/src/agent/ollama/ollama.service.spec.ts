import { Test, TestingModule } from '@nestjs/testing';
import { AgentOllamaService } from './ollama.service';

describe('OllamaService', () => {
  let service: AgentOllamaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgentOllamaService],
    }).compile();

    service = module.get<AgentOllamaService>(AgentOllamaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
