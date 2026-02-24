"use client"

import Navbar from "../../Components/Navbar";
import CreatePlantForm from "./Components/CreatePlantForm";

export default function CreatePage () {

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <CreatePlantForm />

        </main>
    )
}