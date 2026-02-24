import { Planter } from "@/app/Types/types";


export default function PlanterDisplay ({planter}:{planter:Planter}) {

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col w-full"
        >
            <h1
                className="text-xl font-bold text-center mb-4"
            >
                { planter.username }
            </h1>

            <p>
                Email: { planter.email }
            </p>
            <p>
                Phone Number: { planter.phoneNumber }
            </p>
        </div>
    );
}