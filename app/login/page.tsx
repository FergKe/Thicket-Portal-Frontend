"use client"


import Image from "next/image";
import thicketLogo from "../../public/thicketLogo.svg"
import LoginPlanter from "./Components/LoginPlanter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginManager from "./Components/LoginManager";

export default function Login () {

    return (
        <main
            className="flex flex-col items-center w-screen max-h-screen bg-background p-10"
        >
            <Image
            src={thicketLogo}
            className="mb-6"
            alt="Thicket Logo"
            height={100}
            
            />
            <Tabs
                defaultValue="planter"
                className="w-full"
            >
                <TabsList>
                    <TabsTrigger value="planter">Planter</TabsTrigger>
                    <TabsTrigger value="manager">Manager</TabsTrigger>
                </TabsList>
                <TabsContent
                    value="planter"
                    className="w-full"
                >
                    <LoginPlanter />
                </TabsContent>
                <TabsContent
                    value="manager"
                    className="w-full"
                >
                    <LoginManager />
                </TabsContent>
            </Tabs>

        </main>
    );
};