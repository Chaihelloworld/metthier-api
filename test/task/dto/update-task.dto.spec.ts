import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateTaskDto } from '../../../src/task/dto/update-task.dto';
import { TaskStatus } from '../../../src/task/entities/task.entity';

describe('UpdateTaskDto', () => {
  const toDto = (obj: Record<string, unknown>) =>
    plainToInstance(UpdateTaskDto, obj);

  it('should pass with empty body (all fields optional)', async () => {
    const dto = toDto({});
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should pass with valid title', async () => {
    const dto = toDto({ title: 'Updated' });
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail when title is not a string', async () => {
    const dto = toDto({ title: 123 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'title')).toBe(true);
  });

  it('should pass with valid status', async () => {
    const dto = toDto({ status: TaskStatus.DONE });
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail with invalid status', async () => {
    const dto = toDto({ status: 'invalid' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'status')).toBe(true);
  });

  it('should pass with valid description', async () => {
    const dto = toDto({ description: 'Updated desc' });
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail when description is not a string', async () => {
    const dto = toDto({ description: 123 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'description')).toBe(true);
  });

  it('should pass with multiple valid fields', async () => {
    const dto = toDto({
      title: 'Updated',
      description: 'New desc',
      status: TaskStatus.IN_PROGRESS,
    });
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });
});
