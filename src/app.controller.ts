import { Controller, Get, Post, UseInterceptors, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { AppInterceptor } from './app.interceptor';
import type { Request, Response } from 'express';

 @Controller()
export class AppController {
  
  constructor(private readonly appService: AppService) {}

  @Post()
  @UseInterceptors(AppInterceptor)
  getHello(): any {
    return "hello man how are you";
  }
}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      