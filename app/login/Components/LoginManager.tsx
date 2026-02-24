import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import LoginFormManager from "./LoginFormManger";

export default function LoginManager () {

    return (
        <div className="w-full">
            <Card
            className="w-full"
            >
                <CardHeader className="text-primary">
                    <CardTitle
                        className="text-center"
                    >
                        Login as a Manager
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <LoginFormManager/>
                </CardContent>
            </Card>
        </div>
    );
};