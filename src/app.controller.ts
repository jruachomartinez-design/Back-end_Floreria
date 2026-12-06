import { Controller, Get, Res } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import type { Response } from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /** Lo consultan Render y el monitor de disponibilidad; 503 si la base no responde. */
  @Get('health')
  @SkipThrottle()
  async health(@Res({ passthrough: true }) res: Response) {
    const estado = await this.appService.health();
    if (estado.status !== 'ok') res.status(503);
    return estado;
  }
}
