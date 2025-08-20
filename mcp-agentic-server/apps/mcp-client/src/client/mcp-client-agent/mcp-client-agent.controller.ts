/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { randomUUID } from 'crypto';
import {
  Controller,
  Get,
  OnModuleInit,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiQuery } from '@nestjs/swagger';

import { McpClientAgentService } from './mcp-client-agent.service';

@Controller('mcp-client-agent')
export class McpClientAgentController implements OnModuleInit {
  private threadId: string = '1';

  constructor(private readonly mcpClientAgentService: McpClientAgentService) {}

  async onModuleInit(): Promise<void> {
    await this.mcpClientAgentService.onModuleInit();
  }

  @ApiQuery({ name: 'message', required: true })
  @ApiQuery({
    name: 'gwt',
    required: true,
    enum: ['false', 'true'],
    type: 'boolean',
  })
  @Get('/chat')
  async getChat(
    @Req() req: Request,
    @Res() res: Response,
    @Query('message') message: string,
    @Query('gwt') gwt: boolean,
  ) {
    if (!message) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    try {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      });

      // Run the agent
      try {
        const messages = {
          messages: [{ role: 'user', content: message }],
        };

        for await (const [token] of await this.stream(messages, {
          user_name: 'Ludovic',
          gwt: gwt ?? false,
        })) {
          res.write(token.content);
        }

        res.write('');
      } catch (error) {
        console.error('Error during agent execution:', error);
        // Tools throw ToolException for tool-specific errors
        if (error.name === 'ToolException') {
          console.error('Tool execution failed:', error.message);
        }
      }

      res.end();
    } catch (error) {
      console.error('Error during chat:', error);
      res.status(500).json({ error: 'Chat request failed' });
    }
  }

  private async stream(
    messages: {
      messages: { role: string; content: string }[];
    },
    configurable?: Record<string, any>,
  ) {
    const config = {
      configurable: { thread_id: this.threadId, ...configurable },
    };

    return await this.mcpClientAgentService.agent.stream(messages, {
      ...config,
      streamMode: 'messages',
    });
  }

  @Post('/resetThread')
  resetThread() {
    this.threadId = randomUUID().toString();

    console.log('Thread ID reset to:', this.threadId);

    return { threadId: this.threadId };
  }
}
