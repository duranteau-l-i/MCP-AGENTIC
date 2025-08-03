/* eslint-disable @typescript-eslint/no-unsafe-return */
// eslint-disable @typescript-eslint/no-unsafe-assignment

import { Injectable, OnModuleInit } from '@nestjs/common';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';
import { AiService } from '../../ai/ai/ai.service';

@Injectable()
export class McpClientService implements OnModuleInit {
  private client: Client | undefined = undefined;
  private baseUrl = new URL('http://localhost:3010/mcp');
  private transport: StreamableHTTPClientTransport | SSEClientTransport;

  private prompts: any[] = [];
  private resources: any[] = [];
  private tools: any[] = [];

  constructor(private readonly aiService: AiService) {}

  async onModuleInit(): Promise<void> {
    try {
      this.client = new Client({
        name: 'mcp-client',
        version: '1.0.0',
      });
      const transport = new StreamableHTTPClientTransport(
        new URL(this.baseUrl),
      );

      await this.client.connect(transport);
      console.log('Connected using Streamable HTTP transport');

      await this.listResources();
      this.aiService.setTools(this.resources);

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // If that fails with a 4xx error, try the older SSE transport
      console.log(
        'Streamable HTTP connection failed, falling back to SSE transport',
      );
      this.client = new Client({
        name: 'mcp-client',
        version: '1.0.0',
      });
      const sseTransport = new SSEClientTransport(this.baseUrl);
      await this.client.connect(sseTransport);
      console.log('Connected using SSE transport');
    }
  }

  async connect() {
    await this.client?.connect(this.transport);
  }

  async listPrompts() {
    // @ts-expect-error type not available in the SDK
    this.prompts = (await this.client?.listPrompts()) || [];
  }

  async getPrompt(args: { name: string; arguments?: Record<string, any> }) {
    const prompt = await this.client?.getPrompt({
      name: args.name,
      arguments: args.arguments || {},
    });

    return prompt;
  }

  async listResources() {
    // @ts-expect-error type not available in the SDK
    this.resources = await this.client?.listResources();

    return this.resources;
  }

  async readResource(args: { uri: string }) {
    // 'file:///example.txt'

    return await this.client?.readResource({
      uri: args.uri,
    });
  }

  async listTools() {
    // @ts-expect-error type not available in the SDK
    this.tools = await this.client?.listTools();

    return this.tools;
  }

  async callTool(args: { name: string; arguments: Record<string, any> }) {
    const result = await this.client?.callTool({
      name: args.name,
      arguments: args.arguments,
    });

    return result;
  }
}
