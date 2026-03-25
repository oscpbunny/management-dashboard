import type { Manager, Employee, Project, HiringPipeline, GlobalStats } from '../types';

const generateEmployee = (name: string, role: string, department: string, managerId: string): Employee => ({
    id: Math.random().toString(36).substr(2, 9),
    name,
    role,
    department,
    performanceScore: Math.floor(Math.random() * 40) + 60, // 60-100
    taskCompletion: Math.floor(Math.random() * 30) + 70, // 70-100
    attendance: Math.floor(Math.random() * 20) + 80, // 80-100
    email: `${name.toLowerCase().replace(' ', '.')}@company.com`,
    joinDate: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
    skills: ['JavaScript', 'React', 'TypeScript', 'Node.js', 'CSS'].slice(0, Math.floor(Math.random() * 3) + 2),
    performanceHistory: Array.from({ length: 6 }, (_, i) => ({
        month: new Date(2024, 2 - i, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        score: Math.floor(Math.random() * 40) + 60,
        tasksCompleted: Math.floor(Math.random() * 30) + 70,
        attendance: Math.floor(Math.random() * 20) + 80,
    })),
});

const generateProject = (name: string, managerId: string): Project => ({
    id: Math.random().toString(36).substr(2, 9),
    name,
    status: ['Planning', 'In Progress', 'Completed', 'On Hold'][Math.floor(Math.random() * 4)] as any,
    startDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
    endDate: new Date(2024, Math.floor(Math.random() * 12) + 3, Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
    budget: Math.floor(Math.random() * 50000) + 10000,
    progress: Math.floor(Math.random() * 100),
    teamMembers: [],
});

export const mockEmployees: Employee[] = [
    // HR Team
    generateEmployee('Sarah Johnson', 'Senior HR Specialist', 'Human Resources', 'hr-manager'),
    generateEmployee('Mike Chen', 'Recruitment Coordinator', 'Human Resources', 'hr-manager'),
    generateEmployee('Lisa Rodriguez', 'HR Analyst', 'Human Resources', 'hr-manager'),
    generateEmployee('Tom Wilson', 'Benefits Administrator', 'Human Resources', 'hr-manager'),
    generateEmployee('Emma Davis', 'Training Coordinator', 'Human Resources', 'hr-manager'),

    // Operations Team
    generateEmployee('Alex Thompson', 'Operations Supervisor', 'Operations', 'ops-manager'),
    generateEmployee('Rachel Green', 'Logistics Coordinator', 'Operations', 'ops-manager'),
    generateEmployee('David Kim', 'Quality Assurance Lead', 'Operations', 'ops-manager'),
    generateEmployee('Sophia Brown', 'Process Analyst', 'Operations', 'ops-manager'),
    generateEmployee('James Wilson', 'Facilities Manager', 'Operations', 'ops-manager'),

    // Finance Team
    generateEmployee('Jennifer Lee', 'Senior Accountant', 'Finance', 'finance-manager'),
    generateEmployee('Robert Taylor', 'Financial Analyst', 'Finance', 'finance-manager'),
    generateEmployee('Maria Garcia', 'Budget Planner', 'Finance', 'finance-manager'),
    generateEmployee('Chris Anderson', 'Payroll Specialist', 'Finance', 'finance-manager'),
    generateEmployee('Amanda White', 'Audit Coordinator', 'Finance', 'finance-manager'),
];

export const mockManagers: Manager[] = [
    {
        id: 'hr-manager',
        name: 'Karen Smith',
        role: 'HR Manager',
        department: 'Human Resources',
        email: 'karen.smith@company.com',
        departmentBudget: 500000,
        utilizationRate: 85,
        teamSentiment: 4.2,
        team: mockEmployees.filter(e => e.department === 'Human Resources'),
        projects: [
            generateProject('Diversity & Inclusion Initiative', 'hr-manager'),
            generateProject('Employee Wellness Program', 'hr-manager'),
            generateProject('Performance Review System Upgrade', 'hr-manager'),
        ],
    },
    {
        id: 'ops-manager',
        name: 'John Davis',
        role: 'Operations Manager',
        department: 'Operations',
        email: 'john.davis@company.com',
        departmentBudget: 1200000,
        utilizationRate: 92,
        teamSentiment: 4.5,
        team: mockEmployees.filter(e => e.department === 'Operations'),
        projects: [
            generateProject('Process Optimization', 'ops-manager'),
            generateProject('Supply Chain Management System', 'ops-manager'),
            generateProject('Quality Control Enhancement', 'ops-manager'),
            generateProject('Warehouse Automation', 'ops-manager'),
        ],
    },
    {
        id: 'finance-manager',
        name: 'Michael Brown',
        role: 'Finance Manager',
        department: 'Finance',
        email: 'michael.brown@company.com',
        departmentBudget: 2500000,
        utilizationRate: 78,
        teamSentiment: 3.8,
        team: mockEmployees.filter(e => e.department === 'Finance'),
        projects: [
            generateProject('Budget Forecasting Tool', 'finance-manager'),
            generateProject('Financial Reporting System', 'finance-manager'),
            generateProject('Cost Reduction Analysis', 'finance-manager'),
        ],
    },
];

export const hiringPipeline: HiringPipeline[] = [
    { stage: 'Applications', candidates: 150, color: '#3b82f6' },
    { stage: 'Screening', candidates: 75, color: '#8b5cf6' },
    { stage: 'Interviews', candidates: 30, color: '#f59e0b' },
    { stage: 'Offers', candidates: 12, color: '#10b981' },
    { stage: 'Hired', candidates: 8, color: '#22c55e' },
];

export const globalStats: GlobalStats = {
    totalHeadcount: mockEmployees.length + mockManagers.length,
    overallBudget: mockManagers.reduce((sum, manager) => sum + manager.departmentBudget, 0),
    averageSentiment: mockManagers.reduce((sum, manager) => sum + manager.teamSentiment, 0) / mockManagers.length,
    totalProjects: mockManagers.reduce((sum, manager) => sum + manager.projects.length, 0),
};