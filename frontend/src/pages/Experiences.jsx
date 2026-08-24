import ExperienceCard from "../components/experience/ExperienceCard";
import experiences from "../data/experiences";

function Experiences(){

    return (
        <main>
            <h1>Experiences</h1>
            {experiences.map((experiences)=>(
                <ExperienceCard
                key = {experiences.id}
                experience={experiences} />
            ))}
        </main>
    )

}


export default Experiences;