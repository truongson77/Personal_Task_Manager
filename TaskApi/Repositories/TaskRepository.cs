using Microsoft.EntityFrameworkCore;
using TaskApi.Data;
using TaskApi.Models;

namespace TaskApi.Repositories
{
    public class TaskRepository : ITaskRepository
    {
        private readonly AppDbContext _db;

        public TaskRepository(AppDbContext db)
        {
            _db = db;
        }

        public async Task<IEnumerable<TaskItem>> GetAll()
        {
            return await _db.Tasks.AsNoTracking().ToListAsync();
        }

        public async Task<TaskItem?> GetById(int id)
        {
            return await _db.Tasks.FindAsync(id);
        }

        public async Task<TaskItem> Add(TaskItem task)
        {
            _db.Tasks.Add(task);
            await _db.SaveChangesAsync();
            return task;
        }

        public async Task<TaskItem?> Update(TaskItem task)
        {
            var existing = await _db.Tasks.FindAsync(task.Id);
            if (existing == null) return null;

            existing.Title = task.Title;
            existing.DueDate = task.DueDate;
            existing.Status = task.Status;

            await _db.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> Delete(int id)
        {
            var existing = await _db.Tasks.FindAsync(id);
            if (existing == null) return false;

            _db.Tasks.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
