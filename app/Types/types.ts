// <---Job Types--->
type status = "in_progress" | "completed";

export type Job = {
    _id: string,
    jobName: string,
    client: string,
    location: string,
    description: string,
    crew: string[]
    teamLead: string,
    jobSheets: string[]
    status: status
    dateCreated: Date,
    completedDate?: Date | null,
};
export type AggJob = {
    _id: string,
    jobName: string,
    client: string,
    location: string,
    description: string,
    crew: Planter[]
    teamLead: string,
    jobSheets: JobSheet[]
    status: status
    dateCreated: Date,
    completedDate?: Date | null,
};

export type Jobs = {
    jobs: Job[]
};

export type JobStore = {
    job: AggJob;
    jobs: Job[];
    setJobs: (jobs: Job[]) => void;
    fetchJobs: () => Promise<void>
    fetchJob: (id: string) => Promise<void>
    fetchProfileJobs: (id: string) => Promise<void>
};



// <---Planter Types--->
export type Planter = {
    _id: string,
    username?: string | undefined,
    email: string,
    phoneNumber?: string | undefined
    role: "planter" | "teamLead"
};

export type Planters = {
    planters: Planter[]
};

export type PlanterStore = {
    plantersList: Planter[];
    setPlantersList: ( plantersList: Planter[] ) => void;
    fetchPlanters: () => Promise<void>
};

export type PlanterItem = {
    label: string
    value: string
};

export type FilterPlanter = {
    _id: string,
    username: string,
    email: string,
    phoneNumber: string
    role: "planter" | "teamLead"
}


// <---Plant Types--->
export type Plant = {
    _id: string,
    plantName: string,
    basePrice: number
    unsemi: number
    compacted: number
    organicMulch: number
    jute: number
};

export type Plants = {
    plants: Plant[]
};

export type PlantStore = {
    plant: Plant;
    plantList: Plant[];
    setPlantList: ( plantList: Plant[] ) => void;
    fetchPlants: () => Promise<void>
    fetchPlant: (id: string) => Promise<void>
}


// <---Profile Types--->
export type Profile = {
    _id: string;
    username?: string;
    email: string;
    phoneNumber?: string;
    role: "manager" | "planter" | "teamLead";
};

export type resProfile = {
    ok: boolean;
    user?: Profile;
    message?: string;
    token?: string;
}


export type ProfileStore = {
    profile: Profile | null;
    setProfile: (profile: Profile | null) => void;
    fetchProfile: () => Promise<void>;
    clearProfile: () => void;
};

export type PlantsList = {
    _id: string;
    plantId: string;
    plantName: string;
    basePrice: number;
    unsemi?: boolean;
    compacted?: boolean;
    organicMulch?: boolean;
    jute?: boolean;
    quantity: number;
}

export type NonPlantingTaskList = {
    _id: string;
    taskId: string;
    taskName: string;
    taskDescription: string;
    timeStart: string;
    timeEnd: string;
}

export type NonPlantingTaskForTLJS = {
    taskId: string;
    taskName: string;
    taskDescription: string;
    timeStart: string;
    timeEnd: string;
}

export type JobSheet = {
    _id: string;
    jobId: string;
    planterId: string;
    plants?: PlantsList[];
    nonPlantingTask?: NonPlantingTaskList[]
    notes: string;
    dateCreated: Date;
}

export type TLJobSheet = {
    _id: string;
    jobId: string;
    planterId: string;
    plants?: PlantsList[];
    nonPlantingTask?: NonPlantingTaskList[]
    notes: string[];
    dateCreated: Date;
}

export type JobSheetStore = {
    jobSheet: JobSheet | null;
    jobSheets: JobSheet[] | null;
    setJobSheet: (jobSheet: JobSheet | null) => void;
    fetchJobSheets: (id: string) => Promise<void>;
}

export type TLJobSheetStore = {
    tLJobSheet: TLJobSheet | null;
    setTLJobSheet: (jobSheet: TLJobSheet | null) => void;
    fetchTLJobSheets: (id: string) => Promise<void>;
}


export type Task = {
    _id: string;
    taskName: string;
    pricePerHour: number;
};

export type TaskStore = {
    tasks: Task[];
    setTasks: (tasks: Task[]) => void;
    fetchTasks: () => Promise<void>;
}

export type CleanPlant = {
    plantId: number;
    plantName: string;
    quantity: number;
    unsemi: boolean;
    compacted: boolean;
    jute: boolean;
    organicMulch: boolean;
}

export type CleanTask = {
    nonPlantingTask: NonPlantingTaskList[] | undefined;
}

export type RegisteredProfile = {
    _id: string
    username: string
    phoneNumber: string
    role: "planter" | "teamLead" | "manager"
}