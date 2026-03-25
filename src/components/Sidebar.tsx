import React from 'react';
import {
    Users,
    Settings,
    BarChart3,
    Calendar,
    Briefcase,
    DollarSign,
    ChevronRight,
    ChevronDown
} from 'lucide-react';
import type { Manager } from '../types';

interface SidebarProps {
    managers: Manager[];
    selectedManagerId: string | null;
    onSelectManager: (managerId: string) => void;
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
    managers,
    selectedManagerId,
    onSelectManager,
    isCollapsed,
    onToggleCollapse
}) => {
    return (
        <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-80'
            }`}>
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    {!isCollapsed && (
                        <h2 className="text-lg font-semibold text-gray-800">Management Hub</h2>
                    )}
                    <button
                        onClick={onToggleCollapse}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        {isCollapsed ? (
                            <ChevronRight className="w-5 h-5 text-gray-600" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                        )}
                    </button>
                </div>
            </div>

            <nav className="p-4 space-y-2">
                <div className="space-y-1">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Departments
                    </div>

                    {managers.map((manager) => (
                        <div key={manager.id} className="space-y-1">
                            <button
                                onClick={() => onSelectManager(manager.id)}
                                className={`w-full text-left group ${selectedManagerId === manager.id ? 'sidebar-active' : 'sidebar-item'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        {manager.department === 'Human Resources' && (
                                            <Users className="w-5 h-5 text-indigo-600" />
                                        )}
                                        {manager.department === 'Operations' && (
                                            <Settings className="w-5 h-5 text-green-600" />
                                        )}
                                        {manager.department === 'Finance' && (
                                            <DollarSign className="w-5 h-5 text-blue-600" />
                                        )}
                                        {!isCollapsed && (
                                            <span className="font-medium text-gray-700">{manager.department}</span>
                                        )}
                                    </div>
                                    {!isCollapsed && (
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xs text-gray-500">{manager.team.length} members</span>
                                            <span className={`w-2 h-2 rounded-full ${manager.teamSentiment > 4 ? 'bg-green-400' :
                                                    manager.teamSentiment > 3 ? 'bg-yellow-400' : 'bg-red-400'
                                                }`}></span>
                                        </div>
                                    )}
                                </div>
                            </button>

                            {!isCollapsed && selectedManagerId === manager.id && (
                                <div className="ml-8 space-y-1 border-l-2 border-gray-100 pl-3">
                                    {manager.team.map((employee) => (
                                        <div key={employee.id} className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
                                            <div className="flex items-center justify-between">
                                                <span>{employee.name}</span>
                                                <span className={`text-xs px-2 py-1 rounded ${employee.performanceScore > 80 ? 'bg-green-100 text-green-800' :
                                                        employee.performanceScore > 60 ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-red-100 text-red-800'
                                                    }`}>
                                                    {employee.performanceScore}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {!isCollapsed && (
                    <div className="mt-8 pt-4 border-t border-gray-200">
                        <div className="space-y-2">
                            <button className="w-full sidebar-item">
                                <BarChart3 className="w-5 h-5 text-purple-600" />
                                <span>Analytics</span>
                            </button>
                            <button className="w-full sidebar-item">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                <span>Schedule</span>
                            </button>
                            <button className="w-full sidebar-item">
                                <Briefcase className="w-5 h-5 text-indigo-600" />
                                <span>Projects</span>
                            </button>
                        </div>
                    </div>
                )}
            </nav>
        </div>
    );
};