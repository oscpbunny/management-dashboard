import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { TopStatsBar } from './components/TopStatsBar';
import { ManagerProfileCard } from './components/ManagerProfileCard';
import { TeamGrid } from './components/TeamGrid';
import { DepartmentCharts } from './components/DepartmentCharts';
import { EmployeeModal } from './components/EmployeeModal';
import { mockManagers, globalStats, hiringPipeline } from './data/mockData';
import type { Manager, Employee, FilterState } from './types';

function App() {
  const [selectedManagerId, setSelectedManagerId] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    department: '',
    role: '',
    minPerformance: 0,
    maxPerformance: 100
  });

  // Auto-select first manager on load
  useEffect(() => {
    if (mockManagers.length > 0 && !selectedManagerId) {
      setSelectedManagerId(mockManagers[0].id);
    }
  }, [selectedManagerId]);

  const selectedManager = mockManagers.find(m => m.id === selectedManagerId) || mockManagers[0];

  // Filter employees based on search and filters
  const filteredEmployees = selectedManager.team.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !filters.department || employee.department === filters.department;
    const matchesRole = !filters.role || employee.role.toLowerCase().includes(filters.role.toLowerCase());
    const matchesPerformance = employee.performanceScore >= filters.minPerformance &&
      employee.performanceScore <= filters.maxPerformance;

    return matchesSearch && matchesDepartment && matchesRole && matchesPerformance;
  });

  const handleManagerSelect = (managerId: string) => {
    setSelectedManagerId(managerId);
  };

  const handleEmployeeClick = (employee: Employee) => {
    setSelectedEmployee(employee);
  };

  const handleCloseModal = () => {
    setSelectedEmployee(null);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setFilters(prev => ({ ...prev, searchTerm: term }));
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleFilterClick = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, when: "beforeChildren", staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50'}`}>
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          managers={mockManagers}
          selectedManagerId={selectedManagerId}
          onSelectManager={handleManagerSelect}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-80'}`}>
          {/* Top Stats Bar */}
          <TopStatsBar
            stats={globalStats}
            isDarkMode={isDarkMode}
            onToggleDarkMode={handleToggleDarkMode}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            onFilterClick={handleFilterClick}
          />

          {/* Main Dashboard Content */}
          <motion.main
            className="p-6 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Manager Profile Card */}
            <motion.div variants={itemVariants}>
              <ManagerProfileCard manager={selectedManager} />
            </motion.div>

            {/* Team Grid */}
            <motion.div variants={itemVariants}>
              <TeamGrid
                employees={filteredEmployees}
                onEmployeeClick={handleEmployeeClick}
              />
            </motion.div>

            {/* Department Charts */}
            <motion.div variants={itemVariants}>
              <DepartmentCharts
                manager={selectedManager}
                hiringPipeline={hiringPipeline}
              />
            </motion.div>
          </motion.main>
        </div>
      </div>

      {/* Employee Modal */}
      <AnimatePresence>
        {selectedEmployee && (
          <EmployeeModal
            employee={selectedEmployee}
            isOpen={!!selectedEmployee}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>

      {/* Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  value={filters.department}
                  onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  <option value="">All Departments</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={filters.role}
                  onChange={(e) => setFilters(prev => ({ ...prev, role: e.target.value }))}
                  placeholder="e.g., Developer, Manager"
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Performance</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.minPerformance}
                    onChange={(e) => setFilters(prev => ({ ...prev, minPerformance: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-600">{filters.minPerformance}%</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Performance</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.maxPerformance}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPerformance: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-600">{filters.maxPerformance}%</span>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setFilters({
                    searchTerm: '',
                    department: '',
                    role: '',
                    minPerformance: 0,
                    maxPerformance: 100
                  })}
                  className="btn-secondary"
                >
                  Reset Filters
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="btn-primary"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;