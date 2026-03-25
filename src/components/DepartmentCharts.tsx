import React from 'react';
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Area,
    ComposedChart,
    ScatterChart,
    Scatter,
    ReferenceLine
} from 'recharts';
import type { Manager, HiringPipeline } from '../types';

interface DepartmentChartsProps {
    manager: Manager;
    hiringPipeline: HiringPipeline[];
}

export const DepartmentCharts: React.FC<DepartmentChartsProps> = ({ manager, hiringPipeline }) => {
    // Budget vs Actual data for Finance Manager
    const budgetData = [
        { name: 'Q1', budget: 600000, actual: 580000 },
        { name: 'Q2', budget: 650000, actual: 670000 },
        { name: 'Q3', budget: 700000, actual: 650000 },
        { name: 'Q4', budget: 550000, actual: 520000 },
    ];

    // Project timeline data for Operations Manager
    const timelineData = manager.projects.map((project) => ({
        name: project.name,
        start: new Date(project.startDate).getMonth(),
        end: new Date(project.endDate).getMonth(),
        progress: project.progress,
        status: project.status
    }));

    // Performance distribution data
    const performanceData = [
        { range: '90-100', count: manager.team.filter(e => e.performanceScore >= 90).length },
        { range: '80-89', count: manager.team.filter(e => e.performanceScore >= 80 && e.performanceScore < 90).length },
        { range: '70-79', count: manager.team.filter(e => e.performanceScore >= 70 && e.performanceScore < 80).length },
        { range: '60-69', count: manager.team.filter(e => e.performanceScore < 70).length },
    ];

    // Team sentiment over time (mock data)
    const sentimentData = [
        { month: 'Jan', sentiment: 3.8 },
        { month: 'Feb', sentiment: 4.0 },
        { month: 'Mar', sentiment: 4.2 },
        { month: 'Apr', sentiment: 4.1 },
        { month: 'May', sentiment: 4.3 },
        { month: 'Jun', sentiment: 4.5 },
    ];


    const pieColors = ['#8b5cf6', '#3b82f6', '#f59e0b', '#10b981', '#22c55e'];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Budget vs Actual Chart (Finance) */}
                {manager.department === 'Finance' && (
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget vs Actual</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={budgetData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="budget" fill="#8b5cf6" name="Budget" />
                                <Bar dataKey="actual" fill="#3b82f6" name="Actual" />
                                <ReferenceLine y={manager.departmentBudget / 4} stroke="#ef4444" strokeDasharray="5 5" label="Quarterly Target" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Project Timeline (Operations) */}
                {manager.department === 'Operations' && (
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Timeline</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={timelineData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="start" fill="#f59e0b" name="Start" />
                                <Bar dataKey="end" fill="#3b82f6" name="End" />
                                <Bar dataKey="progress" fill="#10b981" name="Progress %" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Hiring Pipeline (HR) */}
                {manager.department === 'Human Resources' && (
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hiring Pipeline</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={hiringPipeline}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="stage" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="candidates" fill="#8b5cf6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Performance Distribution */}
                <div className="card h-[400px]">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Distribution</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={performanceData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent = 0 }) => `${name} ${Math.round(percent * 100)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="count"
                                >
                                    {performanceData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Team Sentiment Trend */}
                <div className="card h-[400px]">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Sentiment Trend</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={sentimentData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis domain={[0, 5]} />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="sentiment" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6' }} />
                                <ReferenceLine y={4} stroke="#10b981" strokeDasharray="3 3" label="Target" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Performance vs Task Completion Scatter */}
                <div className="card h-[400px]">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance vs Task Completion</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart>
                                <CartesianGrid />
                                <XAxis dataKey="taskCompletion" name="Task Completion" unit="%" />
                                <YAxis dataKey="performanceScore" name="Performance Score" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                                <Scatter name="Employees" data={manager.team.map(e => ({
                                    taskCompletion: e.taskCompletion,
                                    performanceScore: e.performanceScore,
                                    name: e.name
                                }))} fill="#3b82f6" />
                                <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="3 3" />
                                <ReferenceLine x={80} stroke="#ef4444" strokeDasharray="3 3" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Combined Chart for all departments */}
            <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Overview</h3>
                <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={manager.team.slice(0, 8).map(e => ({ ...e, shortName: e.name.split(' ')[0] }))}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="shortName" angle={-45} textAnchor="end" height={80} />
                            <YAxis yAxisId="left" orientation="left" />
                            <YAxis yAxisId="right" orientation="right" />
                            <Tooltip />
                            <Legend />
                            <Bar yAxisId="left" dataKey="performanceScore" fill="#8b5cf6" name="Performance" />
                            <Line yAxisId="right" type="monotone" dataKey="taskCompletion" stroke="#3b82f6" name="Task Completion %" />
                            <Area yAxisId="right" type="monotone" dataKey="attendance" fill="#10b981" fillOpacity={0.3} name="Attendance %" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};