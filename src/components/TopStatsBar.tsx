import React from 'react';
import {
    Users,
    DollarSign,
    TrendingUp,
    Calendar,
    Search,
    Sun,
    Moon,
    Filter
} from 'lucide-react';
import type { GlobalStats } from '../types';

interface TopStatsBarProps {
    stats: GlobalStats;
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
    searchTerm: string;
    onSearchChange: (term: string) => void;
    onFilterClick: () => void;
}

export const TopStatsBar: React.FC<TopStatsBarProps> = ({
    stats,
    isDarkMode,
    onToggleDarkMode,
    searchTerm,
    onSearchChange,
    onFilterClick
}) => {
    return (
        <div className="bg-white border-b border-gray-200 shadow-sm">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-6">
                        <h1 className="text-2xl font-bold text-gray-900">Management Dashboard</h1>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date().toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onFilterClick}
                            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <Filter className="w-4 h-4" />
                            <span>Filters</span>
                        </button>

                        <button
                            onClick={onToggleDarkMode}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {isDarkMode ? (
                                <Sun className="w-5 h-5 text-yellow-500" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-600" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search employees..."
                                    value={searchTerm}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-2 text-gray-600">
                                <Users className="w-4 h-4" />
                                <span>Total Headcount</span>
                            </div>
                            <div className="font-semibold text-gray-900">{stats.totalHeadcount.toLocaleString()}</div>
                        </div>

                        <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-2 text-gray-600">
                                <DollarSign className="w-4 h-4" />
                                <span>Overall Budget</span>
                            </div>
                            <div className="font-semibold text-gray-900">
                                ${stats.overallBudget.toLocaleString()}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-2 text-gray-600">
                                <TrendingUp className="w-4 h-4" />
                                <span>Avg. Sentiment</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-indigo-600 h-2 rounded-full"
                                        style={{ width: `${(stats.averageSentiment / 5) * 100}%` }}
                                    ></div>
                                </div>
                                <span className="font-semibold text-gray-900">{stats.averageSentiment.toFixed(1)}/5.0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};