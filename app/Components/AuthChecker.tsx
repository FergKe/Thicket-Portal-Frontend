"use client"

import { useEffect } from "react";
import useProfileStore from "../Stores/useProfileStore";
import { useRouter, usePathname } from "next/navigation";


export default function AuthChecker({ children }: { children: React.ReactNode }) {
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        const publicRoutes = ["/login", "/signUp"];
        const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

        const checkUser = async () => {
            
            if ( profile || isPublicRoute ) {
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

                if( response.ok ) {
                    const result = await response.json();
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
    }, [profile, setProfile, router, pathname])

    return <>{ children }</>
}