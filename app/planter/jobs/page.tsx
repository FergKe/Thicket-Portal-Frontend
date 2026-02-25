import Navbar from "../Components/Navbar";

export default function PlanterJobsPage () {
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <div className="p-6">
                <h1 className="text-xl font-bold text-center">Your Jobs</h1>
                <p className="text-center text-muted-foreground">Manage your current and completed jobs here.</p>
            </div>
        </main>
    );
};
