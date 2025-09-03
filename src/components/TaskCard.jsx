import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '@features/tasks/taskSlice';
import { toast } from 'sonner';

export default function TaskCard({ task }) {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
    toast.success(task.completed ? 'Marked as pending' : 'Marked as complete');
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
    toast.error('Task deleted');
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-4 flex justify-between items-start">
      <div>
        <h3
          className={`text-lg font-semibold ${
            task.completed ? 'line-through text-gray-500' : ''
          }`}
        >
          {task.title}
        </h3>
        <p className="text-sm text-gray-600">{task.description}</p>
        <span className="text-xs text-gray-400">Priority: {task.priority}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleToggle}
          className="text-sm bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button
          onClick={handleDelete}
          className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
