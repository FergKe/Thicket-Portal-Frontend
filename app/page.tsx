import Image from "next/image";
import thicketLogo from "../public/thicketLogo.svg"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export default function Home() {

  return (
    <main
      className="flex max-h-screen flex-col items-center bg-background"
    >
      <Image
        src={thicketLogo}
        alt="Thicket Logo"
        height={240}
        className="mt-32 mb-10"
        />

        <div
          className="flex flex-row gap-10"
        >
          <Button asChild variant="login" size="lg">
            <Link href="/login">
              Login
            </Link>
          </Button>
        </div>
    </main>

);
}
