import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import ollama, {
  AbortableAsyncIterator,
  ChatResponse,
  Message,
  Tool,
} from 'ollama';

@Injectable()
export class AiService {
  private readonly model = 'llama3.2';
  private tools: Tool[] = [];

  constructor(private readonly configService: ConfigService) {}

  setTools(tools: Tool[]): void {
    this.tools = tools;
  }

  async chat(message: Message, format?: string): Promise<ChatResponse> {
    const response: ChatResponse = await ollama.chat({
      model: this.model,
      messages: [message],
      stream: false,
      format: format,
      tools: this.tools,
    });

    return response;
  }

  async chatStream(
    message: Message,
    format?: string,
  ): Promise<AbortableAsyncIterator<ChatResponse>> {
    console.log(this.tools);
    const response = await ollama.chat({
      model: this.model,
      messages: [message],
      stream: true,
      format: format,
      tools: this.tools,
    });

    return response;
  }
}
