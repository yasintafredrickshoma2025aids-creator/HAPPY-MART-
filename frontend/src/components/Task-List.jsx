
function TaskList({
  tasks = [],
  onEdit,
  onDelete,
  onStatusChange,
  isLoading = false,
  hasError = false
}) {
  if (isLoading) {
    return <p className="task-message">Loading tasks...</p>;
  }

  if (hasError) {
    return null;
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-tasks">
        <h3>No tasks yet</h3>
        <p>Create your first task using the form.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task-card" key={task._id}>
          <div className="task-card-top">
            <div>
              <h3>{task.title}</h3>
              <p className="task-description">
                {task.description || "No description provided."}
              </p>
            </div>

            <span
              className={`priority priority-${task.priority || "medium"}`}
            >
              {task.priority || "medium"}
            </span>
          </div>

          <div className="task-card-bottom">
            <select
              className={`task-status status-${task.status || "pending"}`}
              value={task.status || "pending"}
              aria-label={`Status for ${task.title}`}
              onChange={(event) => onStatusChange(task, event.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <div className="task-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>

              <button
                type="button"
                className="danger-button"
                onClick={() => onDelete(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
