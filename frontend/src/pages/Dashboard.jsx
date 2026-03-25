import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../services/apiService';
import Toast from '../components/Toast';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    loadTasks();
  }, [currentPage, filter]);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const response = await taskAPI.getAllTasks(currentPage, 10, filter || null);
      setTasks(response.tasks);
      setTotalPages(response.pages);
    } catch (error) {
      setToast({ message: 'Failed to load tasks', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (formData) => {
    try {
      setIsLoading(true);
      const response = await taskAPI.createTask(
        formData.title,
        formData.description,
        formData.status
      );
      setTasks([response.task, ...tasks]);
      setToast({ message: 'Task created successfully', type: 'success' });
      setShowForm(false);
    } catch (error) {
      setToast({ message: 'Failed to create task', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateTask = async (formData) => {
    try {
      setIsLoading(true);
      const response = await taskAPI.updateTask(
        editingTask._id,
        formData.title,
        formData.description,
        formData.status
      );
      setTasks(tasks.map((t) => (t._id === editingTask._id ? response.task : t)));
      setToast({ message: 'Task updated successfully', type: 'success' });
      setEditingTask(null);
      setShowForm(false);
    } catch (error) {
      setToast({ message: 'Failed to update task', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingTask) {
      handleUpdateTask(formData);
    } else {
      handleCreateTask(formData);
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((t) => t._id !== taskId));
    setToast({ message: 'Task deleted successfully', type: 'success' });
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleStatusChange = (updatedTask) => {
    setTasks(tasks.map((t) => (t._id === updatedTask._id ? updatedTask : t)));
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div style={styles.container}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div style={styles.header}>
        <h2 style={styles.pageTitle}>My Tasks</h2>
        <button onClick={() => setShowForm(true)} style={styles.newTaskBtn}>
          + New Task
        </button>
      </div>

      {showForm && (
        <div style={styles.formContainer}>
          <div style={styles.formCard}>
            <div style={styles.formHeader}>
              <h3 style={styles.formTitle}>
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h3>
              <button onClick={handleCloseForm} style={styles.closeBtn}>✕</button>
            </div>
            <TaskForm
              onSubmit={handleFormSubmit}
              isLoading={isLoading}
              initialData={editingTask}
            />
          </div>
        </div>
      )}

      <div style={styles.filterContainer}>
        <label htmlFor="filter" style={styles.filterLabel}>Filter by Status:</label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
          }}
          style={styles.filterSelect}
        >
          <option value="">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {isLoading && tasks.length === 0 ? (
        <p style={styles.loading}>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>No tasks found. Create one to get started!</p>
        </div>
      ) : (
        <>
          <div style={styles.tasksList}>
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
                onStatusChange={handleStatusChange}
                isAdmin={user?.role === 'admin'}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                style={styles.paginationBtn}
              >
                Previous
              </button>
              <span style={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                style={styles.paginationBtn}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  pageTitle: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#2c3e50',
  },
  newTaskBtn: {
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
  },
  formContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    width: '90%',
    maxWidth: '500px',
  },
  formHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  formTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#2c3e50',
    margin: 0,
  },
  closeBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#7f8c8d',
  },
  filterContainer: {
    marginBottom: '2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  filterLabel: {
    fontWeight: '600',
    color: '#2c3e50',
  },
  filterSelect: {
    padding: '0.5rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
  tasksList: {
    marginBottom: '2rem',
  },
  loading: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: '1rem',
    padding: '2rem',
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '3rem 2rem',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  emptyText: {
    color: '#7f8c8d',
    fontSize: '1.1rem',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '2rem',
  },
  paginationBtn: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  pageInfo: {
    color: '#2c3e50',
    fontWeight: '600',
  },
};

export default Dashboard;
