# Database Migrations

## Naming Convention
```
{version}_{description}.sql
```
- version: 001, 002, 003...
- description: snake_case อธิบายสิ่งที่เปลี่ยน

## วิธีรัน
```bash
docker exec -i metthier-db psql -U metthier -d metthier_db < migrations/{filename}.sql
```

## Migration History

| Version | File | Description |
|---------|------|-------------|
| 001 | 001_create_tasks_table.sql | สร้างตาราง tasks + enum task_status |
