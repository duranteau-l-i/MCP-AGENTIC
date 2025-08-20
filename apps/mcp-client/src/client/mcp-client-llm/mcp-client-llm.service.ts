/* eslint-disable @typescript-eslint/no-unused-vars */
// eslint-disable @typescript-eslint/no-unsafe-assignment

import { Injectable, OnModuleInit } from '@nestjs/common';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';
import { OllamaService } from '../../llm/ollama/ollama.service';

@Injectable()
export class McpClientService implements OnModuleInit {
  private client: Client | undefined = undefined;
  private baseUrl = new URL('http://localhost:3010/mcp');
  private transport: StreamableHTTPClientTransport | SSEClientTransport;

  public readonly llm: OllamaService;

  constructor(private readonly ollamaService: OllamaService) {
    this.llm = ollamaService;
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.initClient();

      const tools = await this.listTools();
      tools.forEach((tool) => this.ollamaService.setTools(tool));

      // const resources = await this.listResources();
      // resources.forEach((resource) => this.ollamaService.setResources(resource));

      // const prompts = await this.listPrompts();
      // prompts.forEach((prompt) => this.ollamaService.setPrompts(prompt));
    } catch (error) {
      // If that fails with a 4xx error, try the older SSE transport
      console.log(
        'Streamable HTTP connection failed, falling back to SSE transport',
      );

      await this.initClient('sse');

      const tools = await this.listTools();
      tools.forEach((tool) => this.ollamaService.setTools(tool));
    }
  }

  private async initClient(type: string = 'streamable-http') {
    this.client = new Client({
      name: 'mcp-client',
      version: '1.0.0',
    });

    if (type === 'streamable-http') {
      this.transport = new StreamableHTTPClientTransport(this.baseUrl);
      console.log('Using Streamable HTTP transport');
    } else {
      this.transport = new SSEClientTransport(this.baseUrl);
      console.log('Using SSE transport');
    }

    await this.client.connect(this.transport);
    console.log(`Connected to MCP server at ${this.baseUrl}`);
  }

  async connect() {
    await this.client?.connect(this.transport);
  }

  async listTools() {
    const result = await this.client?.listTools();

    return result?.tools || [];
  }

  async callTool(args: { name: string; arguments: Record<string, any> }) {
    const result = await this.client?.callTool({
      name: args.name,
      arguments: args.arguments,
    });

    return result;
  }

  async listPrompts() {
    const result = await this.client?.listPrompts();

    return result?.prompts || [];
  }

  async getPrompt(args: { name: string; arguments?: Record<string, any> }) {
    const prompt = await this.client?.getPrompt({
      name: args.name,
      arguments: args.arguments || {},
    });

    return prompt;
  }

  async listResources() {
    const result = await this.client?.listResources();

    return result?.resources || [];
  }

  async readResource(args: { uri: string }) {
    const resource = await this.client?.readResource({
      uri: args.uri,
    });

    return resource;
  }
}
