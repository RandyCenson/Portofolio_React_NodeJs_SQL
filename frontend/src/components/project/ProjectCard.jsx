import { Link } from "react-router-dom";


function ProjectCard({project}){
    return(
        <div className="content-card project-card">
            {/* title */}
            <h2 className="project-item-title">
                {project.title}
            </h2>
            {/* deskripsi */}
            <p className="project-item-description">
                {project.description}
            </p>
            {/* category */}
            <div className="project-item-meta">
                <span>
                    Category: {project.category}
                </span>
                <span>
                    Period: {project.period}
                </span>
            </div>
            
            <Link to={`/project/${project.id}`} className="classic-link">
                View Project
            </Link>

        </div>
    )
}

export default ProjectCard;