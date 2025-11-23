import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/taskApi";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [filter, setFilter] = useState("all");

  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDue, setEditDue] = useState("");
  const [editStatus, setEditStatus] = useState("");

  const load = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data ?? []);
    } catch (err) {
      console.error("Load failed:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    if (!title || !due) return;

    await addTask({ title, dueDate: due, status: "Đang làm" });
    setTitle("");
    setDue("");
    load();
  };

  const changeStatus = async (task) => {
    const newStatus = task.status === "Đang làm" ? "Hoàn thành" : "Đang làm";

    await updateTask(task.id, {
      ...task,
      status: newStatus
    });

    load();
  };

  const remove = async (id) => {
    await deleteTask(id);
    load();
  };

  const filteredTasks = tasks.filter((t) => {
    const s = t.status?.trim().toLowerCase();
    if (filter === "doing") return s === "đang làm";
    if (filter === "done") return s === "hoàn thành";
    return true;
  });

  const openEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDue(task.dueDate?.substring(0, 10) ?? "");
    setEditStatus(task.status);
  };

  const saveEdit = async () => {
    await updateTask(editingTask.id, {
      id: editingTask.id,
      title: editTitle,
      dueDate: editDue,
      status: editStatus
    });

    setEditingTask(null);
    load();
  };

  return (
    <div className="container">
      <h1>Quản lý Task cá nhân</h1>

      {/* Dropdown Filter */}
      <div style={{ marginBottom: "20px", textAlign: "right" }}>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #bbb",
            outline: "none",
          }}
        >
          <option value="all">Tất cả</option>
          <option value="doing">Đang làm</option>
          <option value="done">Hoàn thành</option>
        </select>
      </div>

      {/* Add Input */}
      <div className="input-row">
        <input
          placeholder="Task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        <button className="add-btn" onClick={submit}>
          Thêm
        </button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Due-date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredTasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.dueDate ? t.dueDate.substring(0, 10) : ""}</td>
              <td>
                <span
                  className={`status ${
                    t.status === "Đang làm" ? "status-doing" : "status-done"
                  }`}
                >
                  {t.status}
                </span>
              </td>
              <td>
                <button
                  className="action-btn toggle-btn"
                  onClick={() => changeStatus(t)}
                >
                  Chuyển trạng thái
                </button>

                <button
                  className="action-btn"
                  style={{ background: "#8e24aa", color: "white" }}
                  onClick={() => openEdit(t)}
                >
                  Chỉnh sửa
                </button>

                <button
                  className="action-btn delete-btn"
                  onClick={() => remove(t.id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* EDIT POPUP */}
      {editingTask && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "16px",
              width: "360px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ marginBottom: "15px", textAlign: "center" }}>
              Chỉnh sửa Task
            </h2>

            <label>Tiêu đề</label>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <label>Ngày hết hạn</label>
            <input
              type="date"
              value={editDue}
              onChange={(e) => setEditDue(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <label>Trạng thái</label>
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <option>Đang làm</option>
              <option>Hoàn thành</option>
            </select>

            <button
              className="add-btn"
              onClick={saveEdit}
              style={{
                width: "100%",
                marginBottom: "10px",
                fontSize: "15px",
              }}
            >
              Lưu thay đổi
            </button>

            <button
              className="delete-btn"
              onClick={() => setEditingTask(null)}
              style={{ width: "100%", fontSize: "15px" }}
            >
              Hủy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
