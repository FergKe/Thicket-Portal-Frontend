import { type AggJob } from "@/app/Types/types";


export default function JobDisplay ({job}:{job:AggJob}) {
    const { crew } = job;
    const teamLead = crew.find((member) => member.role === "teamLead")
    const displayCrew = crew.filter((crewMember) => crewMember.role === "planter")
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
                Team Lead: { teamLead?.username }
            </p>
            { displayCrew.map((crewMember) => (
                <p key={crewMember._id}>
                    Crew Member: { crewMember.username }
                </p>

            ))}

        </div>
    )
}