'use client';

import { useEffect, useState } from 'react';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import ProjectStatusChart from './components/ProjectStatusChart';
import RecentActivities from './components/RecentActivities';
import AttendanceChart from './components/AttendanceChart';
import SystemHealth from './components/SystemHealth';
import CheckInOut from './components/CheckInOut';
import QuickActions from './components/QuickActions';
import ModuleGrid from './components/ModuleGrid';

interface DashboardData {
  stats: {
    totalCompanies: number;
    totalEmployees: number;
    activeProjects: number;
    monthlyRevenue: number;
    pendingPayments: number;
    attendanceRate: number;
  };
  revenueData: any[];
  projectStatus: any[];
  activities: any[];
  attendance: {
    present: number;
    absent: number;
    late: number;
    onLeave: number;
  };
  checkInOut: {
    checkedIn: number;
    lastCheckIn: string;
    checkedOut: number;
    lastCheckOut: string;
  };
  systemHealth: any;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('This Month');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch all dashboard data in parallel
        const [stats, revenue, projects, activities, attendance, checkInOut, health] = await Promise.all([
          fetch('/api/dashboard/stats').then(r => r.json()),
          fetch('/api/dashboard/revenue-overview').then(r => r.json()),
          fetch('/api/dashboard/project-status').then(r => r.json()),
          fetch('/api/dashboard/recent-activities').then(r => r.json()),
          fetch('/api/dashboard/attendance-today').then(r => r.json()),
          fetch('/api/dashboard/check-in-out').then(r => r.json()),
          fetch('/api/dashboard/system-health').then(r => r.json())
        ]);

        setData({
          stats: stats.stats,
          revenueData: revenue.data,
          projectStatus: projects.data,
          activities: activities.data,
          attendance: attendance.data,
          checkInOut: checkInOut.data,
          systemHealth: health.data
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Failed to load dashboard data</p>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return value.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, Super Admin 👋</h1>
              <p className="text-gray-600 mt-1">Here's what's happening with your system today.</p>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>Last Quarter</option>
                <option>Last Year</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-6 gap-6 mb-8">
          <StatCard 
            title="Total Companies" 
            value={formatNumber(data.stats.totalCompanies)}
            trend={12}
            icon="🏢"
          />
          <StatCard 
            title="Total Employees" 
            value={formatNumber(data.stats.totalEmployees)}
            trend={8.3}
            icon="👤"
          />
          <StatCard 
            title="Active Projects" 
            value={data.stats.activeProjects}
            trend={5.2}
            icon="📊"
          />
          <StatCard 
            title="Monthly Revenue" 
            value={formatCurrency(data.stats.monthlyRevenue)}
            trend={18.7}
            icon="💰"
          />
          <StatCard 
            title="Pending Payments" 
            value={formatCurrency(data.stats.pendingPayments)}
            trend={-2.5}
            icon="⏳"
          />
          <StatCard 
            title="Attendance Rate" 
            value={`${data.stats.attendanceRate}%`}
            trend={6.4}
            icon="✓"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <RevenueChart data={data.revenueData} />
          <ProjectStatusChart 
            data={data.projectStatus} 
            total={data.stats.activeProjects}
          />
        </div>

        {/* System Health and Recent Activities */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="col-span-1">
            <SystemHealth data={data.systemHealth} />
          </div>
          <div className="col-span-2">
            <RecentActivities activities={data.activities} />
          </div>
        </div>

        {/* Attendance and Check-in/out */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <AttendanceChart 
            present={data.attendance.present}
            absent={data.attendance.absent}
            late={data.attendance.late}
            onLeave={data.attendance.onLeave}
          />
          <CheckInOut 
            checkedIn={data.checkInOut.checkedIn}
            lastCheckIn={data.checkInOut.lastCheckIn}
            checkedOut={data.checkInOut.checkedOut}
            lastCheckOut={data.checkInOut.lastCheckOut}
          />
          <QuickActions />
        </div>

        {/* Modules Grid */}
        <div>
          <ModuleGrid />
        </div>
      </div>
    </div>
  );
}