import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function LoginFormPlanter () {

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
                        Login Planter
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};