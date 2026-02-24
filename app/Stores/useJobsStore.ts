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
        const response = await fetch("http://localhost:3002/api/job/")
        const data = await response.json()
        set({ jobs: data.jobs })
    },
    fetchJob: async (id) => {
        const response = await fetch(`http://localhost:3002/api/job/${id}`)
        const data = await response.json()
        set({ job: data.job })
    }

}));

export default useJobsStore;