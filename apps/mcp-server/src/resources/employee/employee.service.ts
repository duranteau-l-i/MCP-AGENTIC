import { Injectable } from '@nestjs/common';
import { Resource } from '@rekog/mcp-nest';

import { employees } from './content/employee';

@Injectable()
export class EmployeeService {
  @Resource({
    name: 'Employee List',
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
}
