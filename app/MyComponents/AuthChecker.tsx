"use client"

import { useEffect } from "react";
import useProfileStore from "../Stores/useProfileStore";
import { useRouter } from "next/navigation";


export default function AuthChecker({ children }: { children: React.ReactNode }) {
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);
    const router = useRouter()

    useEffect(() => {
        const checkUser = async () => {
            
            if ( profile ) {
                console.log("User is already logged in")
                return;
            }
            
            try {
                const response = await fetch ("http://localhost:3002/api/user/me", {
                    credentials: "include",
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });
                console.log(response)

                if( response.ok ) {
                    const result = await response.json();
                    console.log(result)
                    setProfile(result.profile);
                } else {
                    setProfile(null);
                    router.push("/login");
                };

            } catch (error) {
                console.log(error)
            }
        }
        checkUser()
    }, [profile, setProfile, router])

    return <>{ children }</>
}