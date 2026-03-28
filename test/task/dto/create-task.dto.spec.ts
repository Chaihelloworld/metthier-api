import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateTaskDto } from '../../../src/task/dto/create-task.dto';
import { TaskStatus } from '../../../src/task/entities/task.entity';

describe('CreateTaskDto', () => {
  const toDto = (obj: Record<string, unknown>) =>
    plainToInstance(CreateTaskDto, obj);

  describe('title', () => {
    it('should pass with valid title', async () => {
      const dto = toDto({ title: 'Test Task' });
      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    });

    it('should fail when title is empty', async () => {
      const dto = toDto({ title: '' });
      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0].property).toBe('title');
    });

    it('should fail when title is missing', async () => {
      const dto = toDto({});
      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0].property).toBe('title');
    });

    it('should fail when title is not a string', async () => {
      const dto = toDto({ title: 123 });
      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0].property).toBe('title');
    });
  });

  describe('description', () => {
    it('should pass when description is provided', async () => {
      const dto = toDto({ title: 'Task', description: 'Desc' });
      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    });

    it('should pass when description is omitted', async () => {
      const dto = toDto({ title: 'Task' });
      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    });

    it('should fail when description is not a string', async () => {
      const dto = toDto({ title: 'Task', description: 123 });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'description')).toBe(true);
    });
  });

  describe('status', () => {
    it('should pass with valid status', async () => {
      const dto = toDto({ title: 'Task', status: TaskStatus.IN_PROGRESS });
      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    });

    it('should pass when status is omitted', async () => {
      const dto = toDto({ title: 'Task' });
      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    });

    it('should fail with invalid status', async () => {
      const dto = toDto({ title: 'Task', status: 'invalid' });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'status')).toBe(true);
    });
  });
});
