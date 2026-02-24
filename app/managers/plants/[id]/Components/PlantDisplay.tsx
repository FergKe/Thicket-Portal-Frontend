import { Plant } from "@/app/Types/types";


export default function PlantDisplay ({plant}:{plant:Plant}) {

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col w-full"
        >
            <h1
                className="text-xl font-bold text-center mb-4"
            >
                { plant.plantName }
            </h1>

            <p>
                Base Price: { plant.basePrice }
            </p>
            <p>
                Unsemi: { plant.unsemi }
            </p>
            <p>
                Compacted: { plant.compacted }
            </p>
            <p>
                Jute: { plant.jute }
            </p>
        </div>
    );
}