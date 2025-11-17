import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  async getTasks(@Request() req) {
    return this.tasksService.getUserTasks(req.user.userId);
  }

  @Post()
  async createTask(@Body() createTaskDto: any, @Request() req) {
    return this.tasksService.createTask(createTaskDto, req.user.userId);
  }

  @Put(':id')
  async updateTask(@Param('id') id: string, @Body() updateTaskDto: any) {
    return this.tasksService.updateTask(id, updateTaskDto);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    return this.tasksService.deleteTask(id);
  }
}

