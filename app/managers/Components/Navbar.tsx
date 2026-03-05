import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Link from "next/link"

export default function Navbar () {

    return (
        <nav
            className="flex flex-row items-center bg-primary justify-between sticky top-0 h-16 px-4 z-50"
        >
            <p
                className="text-primary-foreground font-bold text-xl"
            >
                Managers
            </p>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant={"ghost"}
                    size={"sm"}
                    className=""
                >
                    <Menu 
                        color="oklch(0.968 0.007 247.896)"
                        className="size-7"
                    />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
            >
                <DropdownMenuItem asChild>
                    <Link href="/managers">
                        Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/managers/jobs">
                        Jobs
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/managers/planters">
                        Planters
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/managers/plants">
                        Plants
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        </nav>
    );
};