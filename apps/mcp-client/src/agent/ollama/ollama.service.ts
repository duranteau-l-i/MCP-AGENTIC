/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { ChatOllama } from '@langchain/ollama';
import { createReactAgent } from '@langchain/langgraph/prebuilt';
import { MemorySaver } from '@langchain/langgraph';
import { type BaseMessageLike } from '@langchain/core/messages';
import { type RunnableConfig } from '@langchain/core/runnables';
import { givenWhenThenPrompt } from '../prompt/given_when_then';

@Injectable()
export class AgentOllamaService {
  model: ChatOllama;
  agent: ReturnType<typeof createReactAgent>;

  constructor() {
    this.model = new ChatOllama({
      model: 'qwen3',
      baseUrl: 'http://localhost:11434',
    });
  }

  initializeAgent(tools: any[] = []) {
    const dynamicPrompt = (
      state: { messages: BaseMessageLike[] },
      config: RunnableConfig,
    ): BaseMessageLike[] => {
      const userName = config.configurable?.user_name;
      const gwt = config.configurable?.gwt;

      const systemMsg = [
        { role: 'system', content: 'You are a helpful assistant.' },
      ];

      if (userName) {
        systemMsg.push({
          role: 'system',
          content: `You are a helpful assistant. Address the user as ${userName}.`,
        });
      }

      if (gwt) {
        systemMsg.push(givenWhenThenPrompt);
      }

      return [...systemMsg, ...state.messages];
    };

    this.model.bindTools(tools);

    const checkpointer = new MemorySaver();

    this.agent = createReactAgent({
      llm: this.model,
      tools: tools,
      checkpointSaver: checkpointer,
      stateModifier: dynamicPrompt,
    });

    return this.agent;
  }
}
