import Image from "next/image";
import thicketLogo from "@/public/thicketLogo.svg"
import RegisterPlanterCard from "./Components/registerPlanterCard";

export default function RegisterPlanter () {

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
            <RegisterPlanterCard />
        </main>
    );
};