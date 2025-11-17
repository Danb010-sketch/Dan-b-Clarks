import { Controller, Get, Post, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FamiliesService } from './families.service';

@Controller('families')
@UseGuards(AuthGuard('jwt'))
export class FamiliesController {
  constructor(private familiesService: FamiliesService) {}

  @Get()
  async getFamily(@Request() req) {
    return this.familiesService.getFamilyByUserId(req.user.userId);
  }

  @Post('members')
  async addFamilyMember(@Body() memberDto: any, @Request() req) {
    return this.familiesService.addFamilyMember(req.user.userId, memberDto);
  }
}

