import Navbar from "./Components/Navbar";

export default function PlanterPage () {
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <div className="p-6">
                <h1 className="text-xl font-bold">Planter Profile</h1>
                <p className="text-muted-foreground">Welcome to your profile.</p>
            </div>
        </main>
    );
};
