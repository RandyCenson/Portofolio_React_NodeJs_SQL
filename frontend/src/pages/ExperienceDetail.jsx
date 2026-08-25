import { useParams, Link } from "react-router-dom";
import experiences from "../data/experiences"
function ExperienceDetail(){
    const {id} = useParams();
    const experience = experiences.find(
        (experience) => experience.id === id
    );
    if(!experience){
        return(
            <main>
                <h1>Experience Not Found or Under Maintenance</h1>
                <p>Experience ID: {id}</p>
                <button><Link to="/experiences">Show Experiences</Link></button>
            </main>
        );
    }
    return(
        <main className="detail-page experience-detail-page">
            {/* atas */}
            <div className="detail-top experience-detail-top">
                <button><Link to="/experiences">Back</Link></button>
                <span>Experience ID: {id}</span>
            </div>
            {/* summary */}
            <section className="experiences-summary">
                <div className="experience-main-info">
                    <div className="experience-image">
                        foto
                    </div>
                    {/* samping */}
                    <div className="experience-info">
                        <h1>{experience.title}</h1>
                        <div className="experience-meta">
                            <p><strong>Company: </strong>{experience.company}</p>
                            <p><strong>Category: </strong>{experience.category}</p>
                            <p><strong>Period: </strong>{experience.period}</p>
                            <p><strong>Location: </strong>{experience.location}</p>
                            <p><strong>Technologies: </strong>{experience.technologies}</p>
                        </div>
                    </div>
                </div>
                {/* Link perusahaan */}
                <div className="experience-company-link">
                    <strong>Website: </strong>{" "}
                    <a href={experience.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="classic-link">
                        {experience.companyUrl}
                    </a>
                </div>
                {/* deskripsi singkat */}
                <div className="experience-short-description">
                    {experience.description}
                </div>
            </section>

            {/* bawah */}
            <section className="detail-content experience-content">
                <h2>Overview</h2>
                <p>{experience.overview}</p>

                <h2>Responsibilities</h2>
                <p>{experience.responsibilities}</p>

                <h2>Technical Details</h2>
                <p>{experience.technicalDetails}</p>

                <h2>What I Learned</h2>
                <p>{experience.lessons}</p>
            </section>
        </main>
    );
}

export default ExperienceDetail;