"use client"

import { useEffect } from "react";
import useJobsStore from "../Stores/useJobsStore";
import useProfileStore from "../Stores/useProfileStore";
import { Profile } from "../Types/types";
import DisplayProfileInfo from "./Components/DisplayProfileInfo";
import JobCard from "./Components/JobCard";
import Navbar from "./Components/Navbar";

export default function PlanterPage () {
    const profile = useProfileStore((state) => state.profile) as Profile;
    const jobs = useJobsStore((state) => state.jobs)
    const fetchJobsByProfile = useJobsStore((state) => state.fetchProfileJobs)

    useEffect(() => {
        fetchJobsByProfile(profile._id)
    }, [])
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <DisplayProfileInfo profile={profile} />
            <JobCard jobs={jobs} />
        </main>
    );
};

// 