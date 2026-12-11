
import { useEffect, useState } from "react";
import { taskApi } from "../services/api.js";
import TaskForm from "../components/Task-Form.jsx";
import TaskList from "../components/Task-List.jsx";
import "./Task.css";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTasks = async () => {
    try {
      const tasks = await taskApi.getAll();
      setTasks(tasks);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load tasks.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isCurrent = true;

    taskApi.getAll()
      .then((tasks) => {
        if (isCurrent) {
          setTasks(tasks);
          setError("");
        }
      })
      .catch((err) => {
        if (isCurrent) {
          setError(err.message || "Unable to load tasks.");
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleSubmit = async (taskData) => {
    setIsSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingTask) {
        const updatedTask = await taskApi.update(editingTask._id, taskData);
        if (!updatedTask?._id) {
          throw new Error("The server did not return the updated task.");
        }

        setTasks((currentTasks) =>
          currentTasks.map((task) =>
            task._id === updatedTask._id ? updatedTask : task
          )
        );
        setEditingTask(null);
        setSuccess("Task updated successfully.");
      } else {
        const createdTask = await taskApi.create(taskData);
        if (!createdTask?._id) {
          throw new Error("The server did not return the created task.");
        }

        setTasks((currentTasks) => [createdTask, ...currentTasks]);
        setSuccess("Task created successfully.");
      }

      return true;
    } catch (err) {
      setError(err.message || "Unable to save task.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setError("");

    try {
      await taskApi.remove(id);

      if (editingTask?._id === id) {
        setEditingTask(null);
      }

      setIsLoading(true);
      await loadTasks();
    } catch (err) {
      setError(err.message || "Unable to delete task.");
    }
  };

  const handleStatusChange = async (task, status) => {
    setError("");

    try {
      await taskApi.update(task._id, {
        status
      });

      setIsLoading(true);
      await loadTasks();
    } catch (err) {
      setError(err.message || "Unable to update task status.");
    }
  };

  return (
    <main className="tasks-page">
      <header className="tasks-header">
        <div>
          <p className="tasks-eyebrow">WORKSPACE</p>
          <h1>My Tasks</h1>
          <p>Organize your work and track your progress.</p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setIsLoading(true);
            loadTasks();
          }}
          disabled={isLoading}
        >
          Refresh
        </button>
      </header>

      {error && (
        <div className="task-error" role="alert">
          {error}
        </div>
      )}
      {success && (
        <p role="status">{success}</p>
      )}

      <section className="tasks-layout">
        <TaskForm
          key={editingTask?._id ?? "new-task"}
          onSubmit={handleSubmit}
          initialTask={editingTask}
          isSaving={isSaving}
          isDisabled={isLoading}
          onCancel={() => setEditingTask(null)}
        />

        <section className="tasks-list-section">
          <div className="tasks-list-heading">
            <h2>Your Tasks</h2>
            <span>{tasks.length} total</span>
          </div>

          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            hasError={Boolean(error)}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </section>
      </section>
    </main>
  );
}

export default Task;
