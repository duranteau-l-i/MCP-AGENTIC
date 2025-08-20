/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Get, OnModuleInit, Query, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { McpClientService } from './mcp-client-llm.service';
import { ApiQuery } from '@nestjs/swagger';

@Controller('mcp-client-llm')
export class McpClientController implements OnModuleInit {
  constructor(private readonly mcpClientService: McpClientService) {}

  async onModuleInit() {
    await this.mcpClientService.onModuleInit();
  }

  @ApiQuery({ name: 'message' })
  @Get('/chat')
  async getChat(
    @Req() req: Request,
    @Res() res: Response,
    @Query('message') message: string,
  ) {
    if (!message) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const messages = [
      {
        role: 'user',
        content: message,
      },
    ];

    try {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      });

      const chatResponse = await this.mcpClientService.llm.chatStream([
        {
          role: 'user',
          content: message,
        },
      ]);

      for await (const chunk of chatResponse) {
        // Add the model's response to the conversation history
        messages.push({
          role: chunk.message.role,
          content: chunk.message.content,
        });

        // Check if the model decided to use the provided function
        if (
          !chunk.message.tool_calls ||
          chunk.message.tool_calls.length === 0
        ) {
          console.log("The model didn't use the function.");

          res.write(chunk.message.content);
          continue;
        }

        // Process function calls made by the model
        if (chunk.message.tool_calls) {
          console.log(
            'Model called the function with arguments:',
            chunk.message.tool_calls,
          );

          for (const tool of chunk.message.tool_calls) {
            const functionResponse = await this.mcpClientService.callTool({
              name: tool.function.name,
              arguments: tool.function.arguments,
            });
            // Add function response to the conversation
            messages.push({
              role: 'tool',
              content: (functionResponse?.content as any[])[0].text as string,
            });
          }
        }

        // Second API call: Get final response from the model
        const finalResponse =
          await this.mcpClientService.llm.chatStream(messages);

        for await (const chunk of finalResponse) {
          res.write(chunk.message.content);
        }
      }

      res.end();
    } catch (error) {
      console.error('Error during chat:', error);
      res.status(500).json({ error: 'Chat request failed' });
    }
  }
}
