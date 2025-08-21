import { Injectable, OnModuleInit } from '@nestjs/common';
import { MultiServerMCPClient } from '@langchain/mcp-adapters';

import { AgentOllamaService } from '../../agent/ollama/ollama.service';
import { createReactAgent } from '@langchain/langgraph/prebuilt';

@Injectable()
export class McpClientAgentService implements OnModuleInit {
  agent: ReturnType<typeof createReactAgent>;

  private baseUrl = new URL('http://localhost:3010/mcp');
  private client: MultiServerMCPClient;

  constructor(private readonly agentOllamaService: AgentOllamaService) {}

  async onModuleInit(): Promise<void> {
    this.client = this.initServerClient();

    const tools = await this.client.getTools();

    // const toolNames = tools.map((tool) => tool.name);
    // console.log('Tools: ', toolNames);

    this.agent = this.agentOllamaService.initializeAgent(tools);
  }

  initServerClient(): MultiServerMCPClient {
    return new MultiServerMCPClient({
      throwOnLoadError: true,
      prefixToolNameWithServerName: false,
      additionalToolNamePrefix: '',
      useStandardContentBlocks: true,

      mcpServers: {
        myMcpServer: {
          url: this.baseUrl.toString(),
          automaticSSEFallback: false,
        },

        filesystem: {
          command: 'npx',
          args: [
            '-y',
            '@modelcontextprotocol/server-filesystem',
            '/Users/ludovicduranteau/Documents/personal/playground/mcp-agentic/mcp-agentic-server/apps/mcp-client/src/data',
          ],
        },

        playwright: {
          command: 'npx',
          args: ['@playwright/mcp@latest'],
        },
      },
    });
  }
}
