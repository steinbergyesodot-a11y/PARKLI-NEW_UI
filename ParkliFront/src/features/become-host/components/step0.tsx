import { useState } from "react";
import { IoArrowForward } from "react-icons/io5";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../../../components/primitives/Card";
import Button from "../../../components/primitives/Button";

const HOST_RULES = [
    "I own this driveway or have permission to offer it for parking.",
    "The listing details, photos, and availability I provide will be accurate and kept up to date.",
    "The parking space will be accessible and safe for the vehicle types I allow.",
    "I will respect guests' privacy and follow all applicable local laws and property rules.",
];

interface Step0Props {
    onContinue: () => void;
}

export function Step0({ onContinue }: Step0Props) {
    const [agreed, setAgreed] = useState(false);

    return (
        <Card className="mx-auto h-auto w-full max-w-2xl">
            <CardHeader>
                <CardTitle className="text-3xl font-semibold">
                    Before you list your driveway
                </CardTitle>
                <p className="mt-2 text-text-muted">
                    Please read and check each statement to continue.
                </p>
            </CardHeader>

            <CardContent>
                <ul className="divide-y divide-border-subtle text-text-main">
                    {HOST_RULES.map((rule) => (
                        <li key={rule} className="py-4 first:pt-0 last:pb-0">
                            {rule}
                        </li>
                    ))}
                </ul>
            </CardContent>

            <CardFooter className="justify-end border-t border-border-subtle p-6">
                <div className="flex w-full flex-col gap-5">
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-text-main">
                        <input
                            type="checkbox"
                            checked={agreed}
                            onChange={(event) => setAgreed(event.target.checked)}
                            className="mt-0.5 size-4 shrink-0 accent-primary"
                        />
                        <span>I have read and agree to these host requirements.</span>
                    </label>
                    <div className="flex justify-end">
                        <Button
                            type="button"
                            disabled={!agreed}
                            onClick={onContinue}
                            className="flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Agree and continue
                            <IoArrowForward aria-hidden="true" />
                        </Button>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}
