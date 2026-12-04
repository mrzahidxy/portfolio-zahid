import ProjectForm from "../../ProjectForm";

async function UpdateProject({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div>
      <ProjectForm slug={slug} />
    </div>
  );
}

export default UpdateProject;
