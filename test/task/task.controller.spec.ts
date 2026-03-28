import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from '../../src/task/task.controller';
import { TaskService } from '../../src/task/task.service';
import { Task, TaskStatus } from '../../src/task/entities/task.entity';

const mockTask: Task = {
  id: 1,
  title: 'Test Task',
  description: 'Test Description',
  status: TaskStatus.TODO,
  isDelete: false,
  createdAt: new Date(),
  updatedAt: new Date(),
  deletedAt: null,
};

const mockTaskService = {
  findAll: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('TaskController', () => {
  let controller: TaskController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [{ provide: TaskService, useValue: mockTaskService }],
    }).compile();

    controller = module.get<TaskController>(TaskController);

    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return array of tasks', async () => {
      const tasks = [mockTask];
      mockTaskService.findAll.mockResolvedValue(tasks);

      const result = await controller.findAll();

      expect(result).toEqual(tasks);
      expect(mockTaskService.findAll).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('should create and return a task', async () => {
      const dto = { title: 'New Task' };
      mockTaskService.create.mockResolvedValue(mockTask);

      const result = await controller.create(dto);

      expect(result).toEqual(mockTask);
      expect(mockTaskService.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('update', () => {
    it('should update and return a task', async () => {
      const dto = { title: 'Updated' };
      const updated = { ...mockTask, ...dto };
      mockTaskService.update.mockResolvedValue(updated);

      const result = await controller.update(1, dto);

      expect(result).toEqual(updated);
      expect(mockTaskService.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe('remove', () => {
    it('should call service remove', async () => {
      mockTaskService.remove.mockResolvedValue(undefined);

      await controller.remove(1);

      expect(mockTaskService.remove).toHaveBeenCalledWith(1);
    });
  });
});
