export interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    performanceScore: number;
    taskCompletion: number;
    attendance: number;
    email: string;
    avatar?: string;
    joinDate: string;
    skills: string[];
    performanceHistory: {
        month: string;
        score: number;
        tasksCompleted: number;
        attendance: number;
    }[];
}

export interface Manager {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    avatar?: string;
    departmentBudget: number;
    utilizationRate: number;
    teamSentiment: number;
    team: Employee[];
    projects: Project[];
}

export interface Project {
    id: string;
    name: string;
    status: 'Planning' | 'In Progress' | 'Completed' | 'On Hold';
    startDate: string;
    endDate: string;
    budget: number;
    progress: number;
    teamMembers: string[];
}

export interface HiringPipeline {
    stage: string;
    candidates: number;
    color: string;
}

export interface GlobalStats {
    totalHeadcount: number;
    overallBudget: number;
    averageSentiment: number;
    totalProjects: number;
}

export interface FilterState {
    searchTerm: string;
    department: string;
    role: string;
    minPerformance: number;
    maxPerformance: number;
}