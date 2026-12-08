import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { CreateCatDto } from './cats.dto.js';
import { Cat, CatsService } from './cats.service.js';

@Controller('cats')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Post()
  async create(@Body() CreateCatDto: CreateCatDto) {
    this.catsService.create(CreateCatDto);
  }
  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }
}
