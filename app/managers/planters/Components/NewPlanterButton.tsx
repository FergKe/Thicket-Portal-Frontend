import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import Link from "next/link";


export default function NewPlanterButton () {

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    className="mb-4 self-end"
                    variant={'outline'}
                    asChild
                >
                    <Plus 
                        className="size-6"
                    />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Send new planter a request to register.</AlertDialogTitle>
                    <AlertDialogDescription>
                        Send new planter a request to register. Enter planters email to send a request to register.
                    </AlertDialogDescription>
                    <Field>
                        <FieldLabel>Email</FieldLabel>
                        <Input
                            type="email"
                            placeholder="Enter planter email"
                        />
                    </Field>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Send</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
};