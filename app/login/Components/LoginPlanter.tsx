import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoginFormPlanter from "./LoginFormPlanter";

export default function LoginPlanter () {

    return (
        <div className="w-full">
            <Card
            className="w-full"
            >
                <CardHeader className="text-primary">
                    <CardTitle
                        className="text-center"
                    >
                        Login as a Planter
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <LoginFormPlanter/>
                </CardContent>
            </Card>
        </div>
    );
};