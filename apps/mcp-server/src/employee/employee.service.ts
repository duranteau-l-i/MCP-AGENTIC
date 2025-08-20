import { Injectable } from '@nestjs/common';
import { Prompt, Resource, Tool } from '@rekog/mcp-nest';
import * as z from 'zod';

import { employees } from './content/employee';

@Injectable()
export class EmployeeService {
  @Resource({
    name: 'resource_employee_list',
    description: 'A list of employees in the organization',
    mimeType: 'application/json',
    uri: 'mcp://content/employee',
  })
  getEmployees({ uri }: { uri: string }) {
    return {
      contents: [
        {
          uri: uri,
          mimeType: 'application/json',
          text: JSON.stringify(employees, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'tool_employee_list',
    description: 'Provide information about employees of the organization',
  })
  employeeList() {
    return JSON.stringify(employees, null, 2);
  }

  @Prompt({
    name: 'prompt_multilingual-greeting-guide',
    description:
      'Simple instruction for greeting users in their native languages',
    parameters: z.object({
      name: z.string().describe('The name of the person to greet'),
      language: z.string().describe('The language to use for the greeting'),
    }),
  })
  getGreetingInstructions({ name, language }) {
    const result = {
      description: 'Greet users in their native languages!',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Greet ${name} in their preferred language: ${language}`,
          },
        },
      ],
    };

    return result;
  }
}
