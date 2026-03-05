import { create } from 'zustand';
import { 
    type JobStore
} from '../Types/types';


const useJobsStore = create<JobStore>((set) => ({
    job: {
        _id: '',
        jobName: '',
        client: '',
        location: '',
        description: '',
        crew: [],
        teamLead: '',
        jobSheets: [],
        status: 'in_progress',
        dateCreated: new Date(),
        completedDate: null,
    },
    jobs: [],
    setJobs: (jobs) => set({ jobs }),
    fetchJobs: async () => {
        const response = await fetch("http://localhost:3002/api/job/", {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ jobs: data.jobs })
    },
    fetchJob: async (id) => {
        const response = await fetch(`http://localhost:3002/api/job/${id}`, {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ job: data.job })
    },
    fetchProfileJobs: async (id) => {
        try {
            const response = await fetch(`http://localhost:3002/api/job/profile/${id}`, {
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            })
            const data = await response.json()
            set({ jobs: data.job })
            
        } catch ( error ) {
            console.log(error)
        }
    }

}));

export default useJobsStore;