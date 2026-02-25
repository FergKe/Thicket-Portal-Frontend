"use client"

import { useEffect } from "react";
import useProfileStore from "../Stores/useProfileStore";
import { Profile } from "../Types/types";
import Navbar from "./Components/Navbar";

export default function Managers () {
    const profile = useProfileStore((state) => state.profile) as Profile;

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <h1>{profile.username}</h1>
        </main>
    );
};