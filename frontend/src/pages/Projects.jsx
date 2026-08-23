import ProjectCard from "../components/project/ProjectCard";

const projects = [
    {
        id: 1,
        title: "porto web 1",
        description: "desc singkat",
        category: "web develop",
        technology: "React+Vite",
        year: 2026
    },
    {
        id: 2,
        title: "porto web 2",
        description: "desc singkat",
        category: "mobile develop",
        technology: "idk",
        year: 2026
    },
]

function Projects(){
    return(
        <main className="page">
            <div className="container">
                <h1>
                    Projects
                </h1>
                {/* layout */}
                <div className="project-layout">
                    {/* filter */}
                    <aside className="project-filter">
                        <h2>Filter</h2>
                        <div className="filter-group">
                            <label htmlFor="category">Category</label>
                            <select id="category">
                                <option value="">All</option>
                                <option value="web">Web Development</option>
                                <option value="database">Database</option>
                            </select>
                        </div>
                        {/* filter tech */}
                        <div className="filter-group">
                            <label htmlFor="technologyy">
                                Technology
                            </label>
                            <select id="technology">
                                <option id="">All</option>
                                <option id="react">React</option>
                                <option id="nodejs">Node.js</option>
                                <option id="mysql">MySql</option>
                            </select>

                        </div>
                        {/* filter year */}
                        <div className="filter-group">
                            <label htmlFor="year">
                                Year
                            </label>
                            <select id="year">
                                <option value="">all</option>
                                <option value="2026">2026</option>
                                <option value="2025">2025</option>
                            </select>
                        </div>
                        
                    </aside>
                    {/* panel kanan, project list */}
                    <section className="project-list">
                        {/* looping */}
                        {projects.map((project)=>(
                            <ProjectCard key = {project.id} project = {project}/>

                            
                        ))}
                    </section>
                </div>
            </div>
        </main>
    );
}


export default Projects;