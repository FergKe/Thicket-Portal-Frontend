"use client"

import { useEffect } from "react";
import useJobsStore from "../Stores/useJobsStore";
import useProfileStore from "../Stores/useProfileStore";
import { Profile, RegisteredProfile } from "../Types/types";
import DisplayProfileInfo from "./Components/DisplayProfileInfo";
import JobCard from "./Components/JobCard";
import Navbar from "./Components/Navbar";
import { useRouter } from "next/navigation";

export default function PlanterPage () {
    const profile = useProfileStore((state) => state.profile) as Profile;
    const jobs = useJobsStore((state) => state.jobs)
    const fetchJobsByProfile = useJobsStore((state) => state.fetchProfileJobs)
    const router = useRouter()


    useEffect(() => {
        if (profile ) {
            fetchJobsByProfile(profile._id)

        }
    }, [profile, fetchJobsByProfile])
    
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            {!profile ? null : <DisplayProfileInfo profile={profile as RegisteredProfile} />}
            {
                jobs.length === 0 ?

                <p
                    className="font-bold text-center text-xl"
                >
                    No jobs Assigned
                </p>

                : 
                
                <JobCard jobs={jobs} /> 
            }

        </main>
    );
};

// 