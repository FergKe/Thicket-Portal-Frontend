import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";


export default function NewPLantButton () {

    return (
        <Button
                className="mb-4 self-end"
                variant={'outline'}
                asChild
            >
                <Link
                    href={'/managers/plants/create'}
                >
                    <Plus 
                        className="size-6"
                    />
                </Link>
            </Button>
    )
};