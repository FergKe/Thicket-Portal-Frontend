import { Job } from "@/app/Types/types";


export default function JobDisplay ({job}:{job:Job}) {
    const { teamLead, crew } = job;
    const displayCrew = crew.filter((crewMember) => crewMember !== teamLead)
    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col w-full"
        >
            <h1
                className="text-xl font-bold text-center mb-4"
            >
                { job.jobName }
            </h1>
            <p>
                Client: { job.client }
            </p>
            <p>
                Location: { job.location }
            </p>
            <p>
                Description: { job.description }
            </p>
            <p>
                Team Lead: { job.teamLead }
            </p>
            { displayCrew.map((crewMember) => (
                <p key={crewMember}>
                    Crew Member: { crewMember }
                </p>

            ))}

        </div>
    )
}