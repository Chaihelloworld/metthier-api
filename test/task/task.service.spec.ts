import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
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

const mockRepository = {
  find: jest.fn(),
  findOneBy: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  softRemove: jest.fn(),
};

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        { provide: getRepositoryToken(Task), useValue: mockRepository },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);

    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return tasks where isDelete is false', async () => {
      const tasks = [mockTask];
      mockRepository.find.mockResolvedValue(tasks);

      const result = await service.findAll();

      expect(result).toEqual(tasks);
      expect(mockRepository.find).toHaveBeenCalledWith({
        where: { isDelete: false },
        order: { createdAt: 'DESC' },
      });
    });

    it('should return empty array when no tasks', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a task by id', async () => {
      mockRepository.findOneBy.mockResolvedValue(mockTask);

      const result = await service.findOne(1);

      expect(result).toEqual(mockTask);
      expect(mockRepository.findOneBy).toHaveBeenCalledWith({ id: 1, isDelete: false });
    });

    it('should throw NotFoundException when task not found', async () => {
      mockRepository.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create and return a new task', async () => {
      const dto = { title: 'New Task', description: 'Desc', status: TaskStatus.TODO };
      mockRepository.create.mockReturnValue(mockTask);
      mockRepository.save.mockResolvedValue(mockTask);

      const result = await service.create(dto);

      expect(result).toEqual(mockTask);
      expect(mockRepository.create).toHaveBeenCalledWith(dto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockTask);
    });
  });

  describe('update', () => {
    it('should update and return the task', async () => {
      const dto = { title: 'Updated Task' };
      const updatedTask = { ...mockTask, ...dto };
      mockRepository.findOneBy.mockResolvedValue({ ...mockTask });
      mockRepository.save.mockResolvedValue(updatedTask);

      const result = await service.update(1, dto);

      expect(result).toEqual(updatedTask);
      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException when task not found', async () => {
      mockRepository.findOneBy.mockResolvedValue(null);

      await expect(service.update(999, { title: 'x' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should set isDelete to true and soft remove', async () => {
      mockRepository.findOneBy.mockResolvedValue({ ...mockTask });
      mockRepository.save.mockResolvedValue({ ...mockTask, isDelete: true });
      mockRepository.softRemove.mockResolvedValue(undefined);

      await service.remove(1);

      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({ isDelete: true }),
      );
      expect(mockRepository.softRemove).toHaveBeenCalled();
    });

    it('should throw NotFoundException when task not found', async () => {
      mockRepository.findOneBy.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
