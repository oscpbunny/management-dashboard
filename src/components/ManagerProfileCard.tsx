import React from 'react';
import {
    Briefcase,
    DollarSign,
    TrendingUp,
    Users,
    Calendar,
    MessageCircle,
    Edit
} from 'lucide-react';
import type { Manager } from '../types';

interface ManagerProfileCardProps {
    manager: Manager;
}

export const ManagerProfileCard: React.FC<ManagerProfileCardProps> = ({ manager }) => {
    const getSentimentColor = (sentiment: number) => {
        if (sentiment >= 4.5) return 'text-green-600';
        if (sentiment >= 3.5) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getUtilizationColor = (utilization: number) => {
        if (utilization >= 90) return 'text-green-600';
        if (utilization >= 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="card">
            <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        {manager.name.split(' ').map(n => n[0]).join('')}
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center space-x-3">
                            <h2 className="text-xl font-bold text-gray-900">{manager.name}</h2>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full">
                                {manager.role}
                            </span>
                        </div>
                        <p className="text-gray-600 mt-1">{manager.department}</p>
                        <p className="text-sm text-gray-500 mt-2">{manager.email}</p>

                        <div className="flex items-center space-x-6 mt-4">
                            <div className="flex items-center space-x-2">
                                <Users className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-600">{manager.team.length} team members</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-600">{manager.projects.length} active projects</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MessageCircle className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm opacity-80">Department Budget</p>
                            <p className="text-2xl font-bold">${manager.departmentBudget.toLocaleString()}</p>
                        </div>
                        <DollarSign className="w-8 h-8 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm opacity-80">Utilization Rate</p>
                            <p className={`text-2xl font-bold ${getUtilizationColor(manager.utilizationRate)}`}>
                                {manager.utilizationRate}%
                            </p>
                        </div>
                        <TrendingUp className="w-8 h-8 opacity-80" />
                    </div>
                    <div className="mt-2">
                        <div className="w-full bg-white/30 rounded-full h-2">
                            <div
                                className="bg-white h-2 rounded-full"
                                style={{ width: `${manager.utilizationRate}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm opacity-80">Team Sentiment</p>
                            <p className={`text-2xl font-bold ${getSentimentColor(manager.teamSentiment)}`}>
                                {manager.teamSentiment.toFixed(1)}/5.0
                            </p>
                        </div>
                        <Briefcase className="w-8 h-8 opacity-80" />
                    </div>
                    <div className="mt-2">
                        <div className="w-full bg-white/30 rounded-full h-2">
                            <div
                                className="bg-white h-2 rounded-full"
                                style={{ width: `${(manager.teamSentiment / 5) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Top Performers</h3>
                    <div className="space-y-2">
                        {manager.team
                            .sort((a, b) => b.performanceScore - a.performanceScore)
                            .slice(0, 3)
                            .map((employee) => (
                                <div key={employee.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium">
                                            {employee.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{employee.name}</p>
                                            <p className="text-sm text-gray-600">{employee.role}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-indigo-600">{employee.performanceScore}</p>
                                        <p className="text-xs text-gray-500">Score</p>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Projects</h3>
                    <div className="space-y-2">
                        {manager.projects.slice(0, 3).map((project) => (
                            <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-900">{project.name}</p>
                                    <p className="text-sm text-gray-600">{project.status}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-indigo-600">{project.progress}%</p>
                                    <p className="text-xs text-gray-500">Progress</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};