import { Injectable } from '@nestjs/common';

import ollama, {
  AbortableAsyncIterator,
  ChatResponse,
  Message,
  Tool,
} from 'ollama';

@Injectable()
export class OllamaService {
  readonly model = 'qwen3';
  public tools: Tool[] = [];

  constructor() {}

  setTools(data: {
    name: string;
    description?: string;
    inputSchema?: Record<string, any>;
  }): void {
    const tool: Tool = {
      type: 'function',
      function: {
        name: data.name,
        description: data.description,
        type: 'tool',
        // parameters: {
        //   properties: data.inputSchema,
        // },
      },
    };

    this.tools = [...this.tools, tool];
  }

  setResources(data: {
    uri: string;
    description?: string;
    inputSchema?: Record<string, any>;
  }): void {
    const resource: Tool = {
      type: 'function',
      function: {
        name: data.uri,
        description: data.description,
        type: 'resource',
        // parameters: {
        //   properties: data.inputSchema,
        // },
      },
    };

    this.tools = [...this.tools, resource];
  }

  setPrompts(data: {
    name: string;
    description?: string;
    arguments?: Record<string, any>[];
  }): void {
    const prompt: Tool = {
      type: 'function',
      function: {
        name: data.name,
        description: data.description,
        type: 'prompt',
        parameters: {
          properties: data.arguments
            ? data.arguments.reduce(
                (acc, arg) => ({ ...acc, [arg.name]: { ...arg } }),
                {},
              )
            : {},
        },
      },
    };

    this.tools = [...this.tools, prompt];
  }

  async chat(messages: Message[], format?: string): Promise<ChatResponse> {
    const response: ChatResponse = await ollama.chat({
      model: this.model,
      messages: messages,
      stream: false,
      format: format,
      tools: this.tools,
      think: false,
    });

    return response;
  }

  async chatStream(
    messages: Message[],
    format?: string,
  ): Promise<AbortableAsyncIterator<ChatResponse>> {
    const response = await ollama.chat({
      model: this.model,
      messages: messages,
      stream: true,
      format: format,
      tools: this.tools,
      think: false,
    });

    return response;
  }
}
