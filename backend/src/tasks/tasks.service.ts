import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Task, TaskStatus } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private readonly tasksRepo: Repository<Task>,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  async findAll() {
    return this.tasksRepo.find({ order: { order: 'ASC', createdAt: 'ASC' } });
  }

  async findOne(id: string) {
    const task = await this.tasksRepo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async create(dto: CreateTaskDto, userId: string) {
    const createdBy = await this.usersRepo.findOneByOrFail({ id: userId });
    const members = await this.resolveMembers(dto.memberIds);
    const maxOrder = await this.tasksRepo.maximum('order', {
      status: dto.status ?? TaskStatus.TODO,
    });

    const task = this.tasksRepo.create({
      title: dto.title,
      description: dto.description ?? null,
      priority: dto.priority,
      status: dto.status ?? TaskStatus.TODO,
      dueDate: dto.dueDate ?? null,
      labels: dto.labels ?? [],
      order: (maxOrder ?? -1) + 1,
      createdBy,
      members,
    });

    return this.tasksRepo.save(task);
  }

  async update(id: string, dto: UpdateTaskDto) {
    const task = await this.findOne(id);

    if (dto.memberIds) {
      task.members = await this.resolveMembers(dto.memberIds);
    }

    Object.assign(task, {
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.description !== undefined && { description: dto.description }),
      ...(dto.priority !== undefined && { priority: dto.priority }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.dueDate !== undefined && { dueDate: dto.dueDate }),
      ...(dto.labels !== undefined && { labels: dto.labels }),
      ...(dto.order !== undefined && { order: dto.order }),
    });

    return this.tasksRepo.save(task);
  }

  async remove(id: string) {
    const task = await this.findOne(id);
    await this.tasksRepo.remove(task);
    return { id };
  }

  private async resolveMembers(memberIds?: string[]) {
    if (!memberIds || memberIds.length === 0) return [];
    return this.usersRepo.find({ where: { id: In(memberIds) } });
  }
}
