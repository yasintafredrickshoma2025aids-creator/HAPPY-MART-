
import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  priority: "medium"
};

function TaskForm({
  onSubmit,
  initialTask = null,
  isSaving = false,
  isDisabled = false,
  onCancel
}) {
  const [formData, setFormData] = useState(() =>
    initialTask
      ? {
        title: initialTask.title || "",
        description: initialTask.description || "",
        priority: initialTask.priority || "medium"
      }
      : emptyForm
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    const saved = await onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority
    });

    if (saved && !initialTask) {
      setFormData(emptyForm);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-heading">
        <h2>{initialTask ? "Edit Task" : "Create a Task"}</h2>
        <p>
          {initialTask
            ? "Update the details of your task."
            : "Add a new task to your workspace."}
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="task-title">Task title</label>
        <input
          id="task-title"
          name="title"
          type="text"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          maxLength={120}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          name="description"
          placeholder="Describe your task..."
          value={formData.description}
          onChange={handleChange}
          rows={4}
          maxLength={1000}
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="task-form-actions">
        <button
          type="submit"
          className="primary-button"
          disabled={isSaving || isDisabled || !formData.title.trim()}
        >
          {isSaving
            ? "Saving..."
            : isDisabled
              ? "Loading tasks..."
            : initialTask
              ? "Update Task"
              : "Create Task"}
        </button>

        {initialTask && (
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
            disabled={isSaving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
