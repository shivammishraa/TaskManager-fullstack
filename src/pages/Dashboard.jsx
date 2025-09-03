import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setTasks,
  addTask,
} from '@features/tasks/taskSlice';
import { toast, Toaster } from 'sonner';
import TaskForm from '@components/TaskForm';
import TaskCard from '@components/TaskCard';
import FilterTabs from '@components/FilterTabs';

export default function Dashboard() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('Low');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const data = await res.json();
      const formatted = data.map((t) => ({
        id: t.id,
        title: t.title,
        description: '',
        priority: 'High',
        completed: t.completed,
      }));
      const local = JSON.parse(localStorage.getItem('tasks')) || [];
      dispatch(setTasks([...formatted, ...local]));
    };
    fetchTasks();
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (!title.trim()) return toast.error('Title is required');
    const newTask = {
      id: Date.now(),
      title,
      description: desc,
      priority,
      completed: false,
    };
    dispatch(addTask(newTask));
    toast.success('Task added');
    setTitle('');
    setDesc('');
    setPriority('Low');
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'All') return true;
    if (filter === 'Completed') return t.completed;
    if (filter === 'Pending') return !t.completed;
  });

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">Dashboard</h1>

        <TaskForm
          title={title}
          setTitle={setTitle}
          desc={desc}
          setDesc={setDesc}
          priority={priority}
          setPriority={setPriority}
          onSubmit={handleAdd}
        />

        <FilterTabs current={filter} onChange={setFilter} />

        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}
