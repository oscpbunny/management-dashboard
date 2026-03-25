import React from 'react';
import {
    X,
    TrendingUp,
    Calendar,
    Award,
    BarChart3,
    MessageCircle,
    Download,
    Mail,
    Phone
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Employee } from '../types';

interface EmployeeModalProps {
    employee: Employee | null;
    isOpen: boolean;
    onClose: () => void;
}

export const EmployeeModal: React.FC<EmployeeModalProps> = ({ employee, isOpen, onClose }) => {
    if (!isOpen || !employee) return null;

    const getPerformanceTrend = () => {
        const scores = employee.performanceHistory.map(h => h.score);
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        const latest = scores[scores.length - 1];
        return latest > avg ? 'up' : latest < avg ? 'down' : 'stable';
    };

    const getPerformanceColor = (score: number) => {
        if (score >= 90) return 'text-green-600 bg-green-100';
        if (score >= 75) return 'text-yellow-600 bg-yellow-100';
        return 'text-red-600 bg-red-100';
    };

    const trend = getPerformanceTrend();

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                            {employee.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
                            <p className="text-gray-600">{employee.role} • {employee.department}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                                <span className="flex items-center space-x-1">
                                    <Calendar className="w-4 h-4" />
                                    <span>Joined: {employee.joinDate}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                    <Mail className="w-4 h-4" />
                                    <span>{employee.email}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 border-b border-gray-200">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm opacity-80">Current Performance</p>
                                <p className="text-2xl font-bold">{employee.performanceScore}</p>
                            </div>
                            <TrendingUp className="w-8 h-8 opacity-80" />
                        </div>
                        <div className="mt-2 flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(employee.performanceScore)}`}>
                                {trend === 'up' && 'Improving'}
                                {trend === 'down' && 'Needs Attention'}
                                {trend === 'stable' && 'Stable'}
                            </span>
                            <span className="text-xs opacity-80">vs last 6 months</span>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm opacity-80">Task Completion</p>
                                <p className="text-2xl font-bold">{employee.taskCompletion}%</p>
                            </div>
                            <BarChart3 className="w-8 h-8 opacity-80" />
                        </div>
                        <div className="mt-2">
                            <div className="w-full bg-white/30 rounded-full h-2">
                                <div
                                    className="bg-white h-2 rounded-full"
                                    style={{ width: `${employee.taskCompletion}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm opacity-80">Attendance</p>
                                <p className="text-2xl font-bold">{employee.attendance}%</p>
                            </div>
                            <Award className="w-8 h-8 opacity-80" />
                        </div>
                        <div className="mt-2">
                            <div className="w-full bg-white/30 rounded-full h-2">
                                <div
                                    className="bg-white h-2 rounded-full"
                                    style={{ width: `${employee.attendance}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Performance History Chart */}
                <div className="p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance History</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={employee.performanceHistory}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis domain={[50, 100]} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6' }} />
                            <Line type="monotone" dataKey="tasksCompleted" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                            <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Skills and Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills & Expertise</h3>
                        <div className="space-y-2">
                            {employee.skills.map((skill, index) => (
                                <div key={skill} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="font-medium text-gray-900">{skill}</span>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-20 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-indigo-600 h-2 rounded-full"
                                                style={{ width: `${70 + (index * 5)}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm text-gray-600">{70 + (index * 5)}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center space-x-3 p-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors">
                                <MessageCircle className="w-5 h-5" />
                                <span>Send Message</span>
                            </button>
                            <button className="w-full flex items-center space-x-3 p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                                <Download className="w-5 h-5" />
                                <span>Download Report</span>
                            </button>
                            <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                                <Phone className="w-5 h-5" />
                                <span>Schedule Call</span>
                            </button>
                        </div>

                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <h4 className="font-semibold text-gray-900 mb-2">Contact Information</h4>
                            <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex items-center space-x-2">
                                    <Mail className="w-4 h-4" />
                                    <span>{employee.email}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>Start Date: {employee.joinDate}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between p-6 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                        Last updated: {new Date().toLocaleDateString()}
                    </div>
                    <div className="flex items-center space-x-3">
                        <button className="btn-secondary">
                            View Full Profile
                        </button>
                        <button className="btn-primary">
                            Schedule Review
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};