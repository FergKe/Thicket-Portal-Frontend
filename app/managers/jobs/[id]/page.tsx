"use client"

import useJobsStore from "@/app/Stores/useJobsStore"
import Navbar from "../../Components/Navbar"
import JobDisplay from "./Components/JobDisplay"
import { useProjectParams } from "@/app/hooks/useProjectParams"
import { useEffect } from "react"
import TotalJobSheetDisplay from "./Components/TotalJobSheetDisplay"
import JobSheetDisplay from "./Components/JobSheetDisplay"
import useTLJobSheetStore from "@/app/Stores/useTLJobSheetStore"





export default function JobPage () {
    const id = useProjectParams()
    const job = useJobsStore((state) => state.job);
    const tLJobSheet = useTLJobSheetStore((state) => state.tLJobSheet);
    const fetchTLJobSheets = useTLJobSheetStore((state) => state.fetchTLJobSheets);
    const fetchJob = useJobsStore((state) => state.fetchJob)


    useEffect(() => {
        fetchJob(id)
        fetch(id)
    }, [])

    if (!job) {
        return <div>Job not found</div>;
    }

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <JobDisplay job={job} />
            <TotalJobSheetDisplay job={job} jobSheets={job.jobSheets} crew={job.crew} />
            <JobSheetDisplay jobSheets={job.jobSheets} crew={job.crew} />
        </main>
    )
}