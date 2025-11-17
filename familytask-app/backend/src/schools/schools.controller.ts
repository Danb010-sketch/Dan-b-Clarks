import { Controller, Get, Post, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SchoolsService } from './schools.service';

@Controller('schools')
@UseGuards(AuthGuard('jwt'))
export class SchoolsController {
  constructor(private schoolsService: SchoolsService) {}

  @Get()
  async getSchools(@Request() req) {
    return this.schoolsService.getSchools(req.user.userId);
  }

  @Get(':id/analytics')
  async getSchoolAnalytics(@Request() req, @Request() params: any) {
    return this.schoolsService.getSchoolAnalytics(params.id);
  }
}

