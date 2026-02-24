import Image from "next/image";
import thicketLogo from "../../public/thicketLogo.svg"
import SignUpManager from "./Components/SignUpManager";

export default function SignUp () {

    return (
        <main
            className="flex flex-col items-center w-screen min-h-screen bg-background p-10"
        >
            <Image
            src={thicketLogo}
            className="mb-6"
            alt="Thicket Logo"
            height={100}
            />
            <SignUpManager />
        </main>
    );
};