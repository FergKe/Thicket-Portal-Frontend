import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Link from "next/link"

export default function Navbar () {

    return (
        <nav
            className="flex flex-row items-center bg-primary justify-between sticky top-0 h-16 px-4"
        >
            <p
                className="text-primary-foreground font-bold text-xl"
            >
                Planters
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
                    <Link href="/planter">
                        Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/planter/jobs">
                        Jobs
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        </nav>
    );
};
