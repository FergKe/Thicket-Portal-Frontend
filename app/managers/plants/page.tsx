"use client"
import Navbar from "../Components/Navbar";
import PlantList from "./Components/PlantList";

export default function Jobs () {
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <PlantList />
        </main>
    );
};