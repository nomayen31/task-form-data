// src/releases/releases.controller.ts
import { Controller, Post, Patch, Param, Body, Get, Delete, UseGuards, Req } from '@nestjs/common';
import { ReleasesService } from './releases.service';
import { UpdateStep1Dto } from './dto/update-step1.dto';
import { UpdateStep2Dto } from './dto/update-step2.dto';
import { UpdateStep3Dto } from './dto/update-step3.dto';
import { UpdateStep4Dto } from './dto/update-step4.dto';

@Controller('releases')
export class ReleasesController {
  constructor(private readonly releasesService: ReleasesService) {}

  @Post()
  async createRelease(@Body('userId') userId: string) {
    return this.releasesService.createRelease(userId);
  }

  @Patch(':id/step1')
  async updateStep1(@Param('id') id: string, @Body() dto: UpdateStep1Dto) {
    return this.releasesService.updateStep1(id, dto);
  }

  @Patch(':id/step2')
  async updateStep2(@Param('id') id: string, @Body() dto: UpdateStep2Dto) {
    return this.releasesService.updateStep2(id, dto);
  }

  @Patch(':id/step3')
  async updateStep3(@Param('id') id: string, @Body() dto: UpdateStep3Dto) {
    return this.releasesService.updateStep3(id, dto);
  }

  @Patch(':id/step4')
  async updateStep4(@Param('id') id: string, @Body() dto: UpdateStep4Dto) {
    return this.releasesService.updateStep4(id, dto);
  }

  @Post(':id/submit')
  async submitRelease(@Param('id') id: string) {
    return this.releasesService.submitRelease(id);
  }

  @Get(':id')
  async getRelease(@Param('id') id: string) {
    return this.releasesService.getRelease(id);
  }

  @Get('/user/:userId')
  async getUserReleases(@Param('userId') userId: string) {
    return this.releasesService.getUserReleases(userId);
  }

  @Delete(':id')
  async deleteRelease(@Param('id') id: string) {
    return this.releasesService.deleteRelease(id);
  }

  @Get(':id/status')
  async getReleaseStatus(@Param('id') id: string) {
    return this.releasesService.getReleaseStatus(id);
  }
}
