import { Controller, Get, Query, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { McpClientService } from './mcp-client.service';
import { AiService } from '../../ai/ai/ai.service';
import { ApiQuery } from '@nestjs/swagger';

@Controller('mcp-client')
export class McpClientController {
  constructor(
    private readonly mcpClientService: McpClientService,
    private readonly aiService: AiService,
  ) {}

  @ApiQuery({ name: 'message' })
  @Get('/chat')
  async getHello(
    @Req() req: Request,
    @Res() res: Response,
    @Query('message') message: string,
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

      // const resources = await this.mcpClientService.listResources();
      // this.aiService.setTools(resources);
      const chatResponse = await this.aiService.chatStream({
        role: 'user',
        content: message,
      });

      for await (const chunk of chatResponse) {
        res.write(chunk.message.content);
      }

      res.end();
    } catch (error) {
      console.error('Error during chat:', error);
      res.status(500).json({ error: 'Chat request failed' });
    }
  }
}
