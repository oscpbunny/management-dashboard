import React from 'react';
import {
    CheckCircle,
    Clock,
    AlertCircle,
    Eye,
    MessageSquare
} from 'lucide-react';
import type { Employee } from '../types';

interface TeamGridProps {
    employees: Employee[];
    onEmployeeClick: (employee: Employee) => void;
}

export const TeamGrid: React.FC<TeamGridProps> = ({ employees, onEmployeeClick }) => {
    const getPerformanceColor = (score: number) => {
        if (score >= 90) return 'border-green-500 bg-green-50';
        if (score >= 75) return 'border-yellow-500 bg-yellow-50';
        return 'border-red-500 bg-red-50';
    };

    const getTaskCompletionColor = (completion: number) => {
        if (completion >= 90) return 'text-green-600';
        if (completion >= 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getAttendanceColor = (attendance: number) => {
        if (attendance >= 95) return 'text-green-600';
        if (attendance >= 85) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getStatusIcon = (score: number) => {
        if (score >= 90) return <CheckCircle className="w-4 h-4 text-green-600" />;
        if (score >= 75) return <Clock className="w-4 h-4 text-yellow-600" />;
        return <AlertCircle className="w-4 h-4 text-red-600" />;
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Team Members</h2>
                <div className="text-sm text-gray-600">
                    {employees.length} members
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employees.map((employee) => (
                    <div
                        key={employee.id}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${getPerformanceColor(employee.performanceScore)
                            }`}
                        onClick={() => onEmployeeClick(employee)}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                    {employee.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                                    <p className="text-sm text-gray-600">{employee.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                {getStatusIcon(employee.performanceScore)}
                                <span className={`text-sm font-medium ${getTaskCompletionColor(employee.taskCompletion)}`}>
                                    {employee.performanceScore}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Task Completion</span>
                                <span className={getTaskCompletionColor(employee.taskCompletion)}>
                                    {employee.taskCompletion}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full ${employee.taskCompletion >= 90 ? 'bg-green-500' : employee.taskCompletion >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                    style={{ width: `${employee.taskCompletion}%` }}
                                ></div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Attendance</span>
                                <span className={getAttendanceColor(employee.attendance)}>
                                    {employee.attendance}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full ${employee.attendance >= 95 ? 'bg-green-500' : employee.attendance >= 85 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                    style={{ width: `${employee.attendance}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                {employee.skills.slice(0, 3).map((skill) => (
                                    <span key={skill} className="px-2 py-1 bg-white/50 text-xs rounded-full text-gray-700">
                                        {skill}
                                    </span>
                                ))}
                                {employee.skills.length > 3 && (
                                    <span className="px-2 py-1 bg-white bg-opacity-50 text-xs rounded-full text-gray-700">
                                        +{employee.skills.length - 3}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center space-x-2">
                                <button className="p-2 hover:bg-white hover:bg-opacity-50 rounded-lg transition-colors">
                                    <Eye className="w-4 h-4 text-gray-600" />
                                </button>
                                <button className="p-2 hover:bg-white/50 rounded-lg transition-colors">
                                    <MessageSquare className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                            <span>Joined: {employee.joinDate}</span>
                            <span>Email: {employee.email}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};