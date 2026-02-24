import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function LoginFormManager () {

    return (
        <form action="">
            <FieldSet>
                <FieldGroup>
                    <Field>
                        <FieldLabel
                            htmlFor="email"
                            className="text-primary"
                        >
                            Email
                        </FieldLabel>
                        <Input id="email" type="email" placeholder="Email" />
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="password"
                            className="text-primary mb-"
                        >
                            Password
                        </FieldLabel>
                        <Input id="password" type="password" placeholder="Password" />
                    </Field>
                    <Button>
                        Login Manager
                    </Button>
                    <Button>
                        Login with Google
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};