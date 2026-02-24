import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignUpForm () {

    return (
        <form action="">
            <FieldSet>
                <FieldGroup>
                    <Field>
                        <FieldLabel
                            htmlFor="username"
                            className="text-primary"
                        >
                            Username
                        </FieldLabel>
                        <Input id="username" placeholder="Username" />
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="email"
                            className="text-primary mb-"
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
                    <Field>
                        <FieldLabel
                            htmlFor="repeatPassword"
                            className="text-primary mb-"
                        >
                            Repeat Password
                        </FieldLabel>
                        <Input id="repeatPassword" type="password" placeholder="Repeat Password" />
                    </Field>
                    <Button>
                        Sign Up
                    </Button>
                    <Button>
                        Sign Up with Google
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    )
}