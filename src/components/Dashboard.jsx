import React from 'react';
import { MapPin, Clock, Users, TrendingUp, Truck, Calendar, AlertTriangle } from 'lucide-react';
import MetricCard from './MetricCard';
import RouteMap from './RouteMap';
import JobsTable from './JobsTable';
import AnalyticsCharts from './AnalyticsCharts';
import { analytics } from '../data/mockData';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary">Dashboard</h1>
        <p className="text-textSecondary mt-2">
          AI-powered HVAC route optimization and maintenance scheduling
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Route Efficiency"
          value={`${analytics.routeEfficiency.current}%`}
          subtitle="vs 20% target"
          icon={TrendingUp}
          color="accent"
          trend={{ positive: true, value: `+${analytics.routeEfficiency.improvement}%` }}
        />
        <MetricCard
          title="Completed Jobs"
          value={analytics.completedJobs}
          subtitle="This month"
          icon={Calendar}
          color="success"
          trend={{ positive: true, value: "+12%" }}
        />
        <MetricCard
          title="Active Routes"
          value={analytics.activeRoutes}
          subtitle="Real-time tracking"
          icon={Truck}
          color="primary"
        />
        <MetricCard
          title="Avg Response Time"
          value={`${analytics.avgResponseTime}min`}
          subtitle="Emergency calls"
          icon={Clock}
          color="warning"
          trend={{ positive: false, value: "-3min" }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route Map - Takes 2 columns */}
        <div className="lg:col-span-2">
          <RouteMap />
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <MetricCard
            title="Customer Satisfaction"
            value={`${analytics.customerSatisfaction}%`}
            subtitle="Based on 234 reviews"
            icon={Users}
            color="success"
            trend={{ positive: true, value: "+2.1%" }}
          />
          <MetricCard
            title="Fuel Savings"
            value={`${analytics.fuelSavings}%`}
            subtitle="vs traditional routing"
            icon={MapPin}
            color="accent"
            trend={{ positive: true, value: "+5.2%" }}
          />
          <MetricCard
            title="Revenue Growth"
            value={`${analytics.revenueGrowth}%`}
            subtitle="Year over year"
            icon={TrendingUp}
            color="primary"
            trend={{ positive: true, value: "+3.1%" }}
          />
        </div>
      </div>

      {/* Jobs Table */}
      <JobsTable />

      {/* Analytics Charts */}
      <AnalyticsCharts />
    </div>
  );
};

export default Dashboard;