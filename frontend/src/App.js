import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'https://task-tracker-backend-2k0l.onrender.com';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: '',
    status: 'Pending'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data.success) {
        setTasks(data.data);
      }
    } catch (error) {
      showNotification('Error fetching tasks', 'error');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const url = editingTask ? `${API_URL}/${editingTask._id}` : API_URL;
      const method = editingTask ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        showNotification(data.message, 'success');
        resetForm();
        fetchTasks();
        setShowForm(false);
      } else {
        showNotification(data.message, 'error');
      }
    } catch (error) {
      showNotification('Error saving task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate.split('T')[0],
      status: task.status
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        showNotification(data.message, 'success');
        fetchTasks();
      } else {
        showNotification(data.message, 'error');
      }
    } catch (error) {
      showNotification('Error deleting task', 'error');
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    
    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (data.success) {
        showNotification('Status updated', 'success');
        fetchTasks();
      }
    } catch (error) {
      showNotification('Error updating status', 'error');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: '',
      status: 'Pending'
    });
    setErrors({});
    setEditingTask(null);
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const isFormValid = () => {
    return formData.title.trim() && formData.dueDate && Object.keys(errors).length === 0;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>📋 Task Tracker</h1>
        <p>Organize your daily tasks efficiently</p>
      </div>

      {!showForm && (
        <button
          className="add-task-btn"
          onClick={() => setShowForm(true)}
        >
          + Add New Task
        </button>
      )}

      {showForm && (
        <div className="form-container">
          <div className="form-header">
            <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
            <button
              className="close-btn"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>
                Task Title <span className="required">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className={errors.title ? 'input-error' : ''}
                placeholder="Enter task title"
              />
              {errors.title && <div className="error">{errors.title}</div>}
            </div>

            <div className="form-group">
              <label>Task Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className={errors.description ? 'input-error' : ''}
                placeholder="Enter task description (optional)"
              />
              {errors.description && <div className="error">{errors.description}</div>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Priority <span className="required">*</span>
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Due Date <span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                  className={errors.dueDate ? 'input-error' : ''}
                />
                {errors.dueDate && <div className="error">{errors.dueDate}</div>}
              </div>

              <div className="form-group">
                <label>
                  Status <span className="required">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={!isFormValid() || loading}
              >
                {loading ? 'Saving...' : editingTask ? 'Update Task' : 'Create Task'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Click the button above to create your first task</p>
        </div>
      ) : (
        <div className="tasks-container">
          {tasks.map((task) => (
            <div
              key={task._id}
              className={`task-card ${task.status === 'Completed' ? 'completed' : ''}`}
            >
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
                  {task.priority}
                </span>
              </div>

              {task.description && (
                <p className="task-description">{task.description}</p>
              )}

              <div className="task-meta">
                <span className={`status-badge status-${task.status.toLowerCase()}`}>
                  {task.status}
                </span>
                <span>📅 {formatDate(task.dueDate)}</span>
              </div>

              <div className="task-actions">
                <button
                  className={`action-btn ${task.status === 'Completed' ? 'btn-pending' : 'btn-complete'}`}
                  onClick={() => toggleStatus(task)}
                >
                  {task.status === 'Completed' ? '↩ Reopen' : '✓ Complete'}
                </button>
                <button
                  className="action-btn btn-edit"
                  onClick={() => handleEdit(task)}
                >
                  ✏ Edit
                </button>
                <button
                  className="action-btn btn-delete"
                  onClick={() => handleDelete(task._id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}

export default App;
