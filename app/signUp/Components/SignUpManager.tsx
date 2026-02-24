import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SignUpForm from "./SignUpForm";

export default function SignUpManager () {

    return (
        <div className="w-full">
            <Card
            className="w-full"
            >
                <CardHeader className="text-primary">
                    <CardTitle
                        className="text-center"
                    >
                        Sign Up
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <SignUpForm />
                </CardContent>
            </Card>
        </div>
    );
};