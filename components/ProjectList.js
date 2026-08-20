import ProjectCard from './ProjectCard';
import EmptyState from './EmptyState';

export default function ProjectList({ projects = [] }) {
  if (projects.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No Projects Found"
        message="We couldn't find any projects matching your current search or filters. Try adjusting your query or resetting filters."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
