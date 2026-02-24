import Navbar from "../../Components/Navbar";
import CreateJobForm from "./Components/CreateJobForm";


export default function CreateJobPage () {

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <CreateJobForm />

        </main>
    )
}