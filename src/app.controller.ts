import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('db-test')
  async checkDb() {
    try {
      const result = await this.prisma.$queryRaw`SELECT NOW()`;
      return { ok: true, message: 'Database Connected!', serverTime: result };
    } catch (error) {
      return { ok: false, message: 'Database NOT Connected!', error: error.message };
    }
  }
}
