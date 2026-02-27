
import EditProfileForm from "./Components/EditProfileForm";
import Navbar from "../Components/Navbar";

export default function EditProfilePage() {
    return (
        <main className="lex flex-col w-full min-h-full bg-background">
            <Navbar />
            <EditProfileForm />
        </main>
    );
}
