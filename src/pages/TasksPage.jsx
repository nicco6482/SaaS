import PageHeader from '../components/PageHeader';
import { groupTasksByProject } from '../services/taskService';
import TaskItem from '../components/TaskItem';

export default function TasksPage({ tasks, setTasks }) {
  const groupedTasks = groupTasksByProject(tasks);

  const onToggle = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const completedCount = tasks.filter((task) => task.done).length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Tareas"
        description="Seguimiento operativo organizado por proyecto, con foco en pendientes."
        meta={`${completedCount}/${tasks.length} completadas`}
      />
      <div className="space-y-5">
        {groupedTasks.map(([project, projectTasks]) => (
          <div key={project} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 bg-white dark:bg-slate-900 shadow-card">
            <h3 className="font-semibold mb-3">{project}</h3>
            <div className="space-y-2">
              {projectTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
