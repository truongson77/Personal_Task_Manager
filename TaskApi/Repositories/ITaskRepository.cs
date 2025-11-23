using TaskApi.Models;

namespace TaskApi.Repositories
{
    public interface ITaskRepository
    {
        Task<IEnumerable<TaskItem>> GetAll();
        Task<TaskItem?> GetById(int id);
        Task<TaskItem> Add(TaskItem task);
        Task<TaskItem?> Update(TaskItem task);
        Task<bool> Delete(int id);
    }
}
