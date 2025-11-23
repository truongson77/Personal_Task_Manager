using TaskApi.Models;
using TaskApi.Repositories;

namespace TaskApi.Services
{
    public class TaskService
    {
        private readonly ITaskRepository _repo;

        public TaskService(ITaskRepository repo)
        {
            _repo = repo;
        }

        public Task<IEnumerable<TaskItem>> GetAll() => _repo.GetAll();
        public Task<TaskItem?> Get(int id) => _repo.GetById(id);
        public Task<TaskItem> Add(TaskItem task) => _repo.Add(task);
        public Task<TaskItem?> Update(TaskItem task) => _repo.Update(task);
        public Task<bool> Delete(int id) => _repo.Delete(id);
    }
}
