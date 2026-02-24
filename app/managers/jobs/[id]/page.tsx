"use client"

import useJobsStore from "@/app/Stores/useJobsStore"
import Navbar from "../../Components/Navbar"
import JobDisplay from "./Components/JobDisplay"
import { useProjectParams } from "@/app/hooks/useProjectParams"




export default function JobPage () {
    const id = useProjectParams()
    const job = useJobsStore((state) => state.jobs.find((job) => job._id === id));

    if (!job) {
        return <div>Job not found</div>;
    }

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <JobDisplay job={job} />
        </main>
    )
}