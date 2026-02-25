"use client"


import useProfileStore from "../Stores/useProfileStore";
import { Profile } from "../Types/types";
import Navbar from "./Components/Navbar";
import ProfileDisplay from "./Components/ProfileDisplay";

export default function Managers () {
    const profile = useProfileStore((state) => state.profile) as Profile
    console.log(profile)

    return (
        <main
            className="flex flex-col w-full min-h-screen bg-background"
        >
            <Navbar />
            <ProfileDisplay profile={profile} />
        </main>
    );
};