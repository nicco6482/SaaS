export const groupTasksByProject = (tasks) => {
  const grouped = tasks.reduce((acc, task) => {
    if (!acc[task.project]) acc[task.project] = [];
    acc[task.project].push(task);
    return acc;
  }, {});

  return Object.entries(grouped)
    .sort(([projectA], [projectB]) => projectA.localeCompare(projectB, 'es'))
    .map(([project, projectTasks]) => [
      project,
      [...projectTasks].sort((a, b) => Number(a.done) - Number(b.done) || a.label.localeCompare(b.label, 'es'))
    ]);
};
