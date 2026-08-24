import { Link } from "react-router-dom";


function ExperienceCard({experience}){
    return(
        <div className="content-card experience-card">
            {/* title */}
            <h2 className="experience-item-title">
                {experience.title}
            </h2>
            {/* deskripsi */}
            <p className="experience-item-description">
                {experience.description}
            </p>
            {/* category */}
            <div className="experience-item-meta">
                <span>
                    Category: {experience.category}
                </span>
                <span>
                    Period: {experience.period}
                </span>
            </div>
            
            <Link to={`/experience/${experience.id}`} className="classic-link">
                View experience
            </Link>

        </div>
    )
}

export default ExperienceCard;