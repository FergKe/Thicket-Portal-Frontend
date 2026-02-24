import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function RegisterPlanterForm () {

    return (
        <form action="">
            <FieldSet>
                <FieldGroup>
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
                            className="text-primary"
                        >
                            Repeat Password
                        </FieldLabel>
                        <Input id="repeatPassword" type="password" placeholder="Repeat Password" />
                    </Field>
                    <Button>
                        Set Password
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};