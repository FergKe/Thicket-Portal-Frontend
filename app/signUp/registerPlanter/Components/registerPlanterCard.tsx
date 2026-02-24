import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import RegisterPlanterForm from "./registerPlanterForm";

export default function RegisterPlanterCard () {

    return (
        <div className="w-full">
            <Card
            className="w-full"
            >
                <CardHeader className="text-primary">
                    <CardTitle
                        className="text-center"
                    >
                        Set your password
                    </CardTitle>
                    <CardDescription
                        
                    >
                        Set your password for your account.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <RegisterPlanterForm />
                </CardContent>
            </Card>
        </div>
    );
};