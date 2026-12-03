import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get('health')
  checkHealth() {
    return {
      status: 'online',
      message: 'Minha API está funcionando!',
      timestamp: new Date()
    };
  }
}