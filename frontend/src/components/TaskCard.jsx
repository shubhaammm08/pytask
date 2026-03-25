import React from 'react';
import { taskAPI } from '../services/apiService';

const TaskCard = ({ task, onDelete, onEdit, onStatusChange, isAdmin }) => {
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        setIsDeleting(true);
        await taskAPI.deleteTask(task._id);
        onDelete(task._id);
      } catch (error) {
        alert('Failed to delete task');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const updatedTask = await taskAPI.updateTask(
        task._id,
        task.title,
        task.description,
        newStatus
      );
      onStatusChange(updatedTask.task);
    } catch (error) {
      alert('Failed to update task status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#27ae60';
      case 'in-progress':
        return '#f39c12';
      case 'pending':
        return '#95a5a6';
      default:
        return '#95a5a6';
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h3 style={styles.title}>{task.title}</h3>
        <span style={{ ...styles.statusBadge, backgroundColor: getStatusColor(task.status) }}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p style={styles.description}>{task.description}</p>
      )}

      {isAdmin && (
        <p style={styles.owner}>Owner: {task.userId?.name || 'Unknown'}</p>
      )}

      <div style={styles.cardFooter}>
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          style={styles.statusSelect}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div style={styles.actions}>
          <button onClick={() => onEdit(task)} style={styles.editBtn}>Edit</button>
          <button onClick={handleDelete} disabled={isDeleting} style={styles.deleteBtn}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1rem',
    transition: 'all 0.2s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '0.5rem',
    gap: '1rem',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#2c3e50',
    margin: 0,
  },
  statusBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    color: 'white',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'capitalize',
    whiteSpace: 'nowrap',
  },
  description: {
    color: '#7f8c8d',
    fontSize: '0.95rem',
    marginBottom: '0.5rem',
  },
  owner: {
    color: '#95a5a6',
    fontSize: '0.85rem',
    fontStyle: 'italic',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  statusSelect: {
    padding: '0.5rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editBtn: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
};

export default TaskCard;
