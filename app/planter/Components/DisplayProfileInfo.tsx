import { type Profile } from "@/app/Types/types";


export default function DisplayProfileInfo ({profile}: {profile: Profile}) {

    return (
        <div
            className="p-6"
        >
            <h1
                className="font-bold text-2xl text-primary text-center"
            >
                {profile.username}
            </h1>
        </div>
    )
}