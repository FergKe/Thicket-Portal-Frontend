import { RegisteredProfile, type Profile } from "@/app/Types/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


export default function DisplayProfileInfo ({profile}: {profile: RegisteredProfile}) {


    return (
        <div
            className="p-6"
        >
            <h1
                className="font-bold text-2xl text-primary text-center"
            >
                {profile.username ? profile.username : "Unknown"}
            </h1>
        </div>
    )
}