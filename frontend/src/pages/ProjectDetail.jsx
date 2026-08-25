import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
function ProjectDetail(){
    // ambil id
    const {id} = useParams();

    
    const project = projects.find(
        (project)=>project.id === id
    );

    if (!project){
        return(
            <main>
                <h1>Project ID not found or under maintenance</h1>
                <p>project ID: {id}</p>
                <Link to={"/projects"}>Back</Link>
            </main>
        );
    }

    return (

        <main className="detail-page project-detail-page">
            <div className="detail-top project-detail-top">
                <button><Link to={"/projects"}>Show Projects</Link></button>
                <span>Project ID: {project.id}</span>
            </div>
            {/* section 1 */}
            <section className="Project Summary">
                <div className="project-main-info">
                    {/* foto */}
                    <div className="project-image">
                        Foto
                    </div>
                    {/* kanan */}
                    <div className="project-info">
                        <h1>{project.title}</h1>
                        <div className="project-meta">
                            <p>
                                <strong>Bidang: </strong> {project.field}
                            </p>
                            <p>
                                <strong>Role: </strong> {project.role}
                            </p>
                            <p>
                                <strong>Technologies: </strong> {project.technologies}
                            </p>
                            <p>
                                <strong>Language: </strong> {project.Language}
                            </p>


                        </div>
                    </div>
                </div>
                {/* demo */}
                <div className="project-demo">
                    <strong>Demo: </strong> {" "}
                    <a href="{project.demoUrl" target="_blank" rel="noreferrer">{project.demoUrl}</a>
                </div>
                {/* desc singkat */}
                <div className="project-short-description">
                    <p>
                        {project.shortDescription}
                    </p>
                </div>
            </section>
            {/* section 2 (bawah) */}
            <section className="detail-content project-content">
                <h2>Problem</h2>    
                <p>{project.problem}</p>
                <h2>Solution</h2>
                <p>{project.solution}</p>
                <h2>Features</h2>
                <p>{project.features}</p>
                <h2>Technical Details</h2>
                <p>{project.technicalDetails}</p>
            </section>


        </main>

    )
}


export default ProjectDetail;