"use client"

import { 
    AlertDialog, 
    AlertDialogCancel, 
    AlertDialogContent, 
    AlertDialogDescription, 
    AlertDialogFooter, 
    AlertDialogHeader, 
    AlertDialogTitle, 
    AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newPlanterRequestSchema, NewPlanterRequestData } from "@/app/Schemas/schemas";
import { useState } from "react";


export default function NewPlanterButton () {
    const [open, setOpen] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<NewPlanterRequestData>({
        resolver: zodResolver(newPlanterRequestSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: NewPlanterRequestData) => {
        try {
            console.log("Planter registration request data:", data);
            const sendEmail = await fetch("http://localhost:3002/api/user/createPlanter", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(data),
            });
            const result = await sendEmail.json();
            console.log(result);
            reset();
            setOpen(false);
        } catch ( error ) {
            console.log(error)
            reset();
            setOpen(false);
        }
    };

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);
        if (!newOpen) {
            reset();
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogTrigger asChild>
                <Button
                    className="mb-4 self-end"
                    variant={'outline'}
                    size={'icon'}
                >
                    <Plus 
                        className="size-6"
                    />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Send new planter a request to register.</AlertDialogTitle>
                        <AlertDialogDescription>
                            Send new planter a request to register. Enter planters email to send a request to register.
                        </AlertDialogDescription>
                        <Field className="mt-4">
                            <FieldLabel>Email</FieldLabel>
                            <Input
                                {...register("email")}
                                type="email"
                                placeholder="Enter planter email"
                            />
                            <FieldError errors={[errors.email]} />
                        </Field>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-6">
                        <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
                        <Button type="submit">Send</Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
};
