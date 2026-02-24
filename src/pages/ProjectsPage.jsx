import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage({ projects }) {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Proyectos"
        description="Portafolio de iniciativas con seguimiento de avance, fechas y presupuesto."
        meta={`${projects.length} activos`}
      />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
