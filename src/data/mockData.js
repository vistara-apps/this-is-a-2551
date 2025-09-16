// Mock data for TechRoute application

export const technicians = [
  {
    id: 1,
    name: "Mike Johnson",
    current_location: { lat: 40.7128, lng: -74.0060 },
    skills: ["HVAC Repair", "Filter Installation", "Maintenance"],
    vehicle_capacity: 50,
    status: "active"
  },
  {
    id: 2,
    name: "Sarah Chen",
    current_location: { lat: 40.7580, lng: -73.9855 },
    skills: ["HVAC Repair", "Diagnostics", "Emergency Service"],
    vehicle_capacity: 45,
    status: "en_route"
  },
  {
    id: 3,
    name: "David Rodriguez",
    current_location: { lat: 40.6892, lng: -74.0445 },
    skills: ["Filter Installation", "Maintenance", "Commercial"],
    vehicle_capacity: 60,
    status: "on_job"
  }
];

export const customers = [
  {
    id: 1,
    name: "Acme Corp",
    address: "123 Business Ave, NY 10001",
    contact_info: "555-0101",
    hvac_system_info: "Commercial Unit - 50 ton",
    service_history: ["Filter replacement", "Annual maintenance"]
  },
  {
    id: 2,
    name: "Johnson Residence",
    address: "456 Home Street, NY 10002",
    contact_info: "555-0102",
    hvac_system_info: "Residential - Central Air",
    service_history: ["Emergency repair", "Filter delivery"]
  }
];

export const serviceJobs = [
  {
    id: 1,
    customer_id: 1,
    technician_id: 1,
    scheduled_time: "2024-01-15T10:00:00",
    completion_time: null,
    job_type: "Filter Replacement",
    location: { lat: 40.7589, lng: -73.9851 },
    status: "scheduled",
    estimated_duration: 60,
    filter_delivery_required: true,
    priority: "medium"
  },
  {
    id: 2,
    customer_id: 2,
    technician_id: 2,
    scheduled_time: "2024-01-15T14:00:00",
    completion_time: null,
    job_type: "Emergency Repair",
    location: { lat: 40.7505, lng: -73.9934 },
    status: "in_progress",
    estimated_duration: 120,
    filter_delivery_required: false,
    priority: "high"
  }
];

export const routes = [
  {
    id: 1,
    technician_id: 1,
    creation_time: "2024-01-15T08:00:00",
    start_location: { lat: 40.7128, lng: -74.0060 },
    end_location: { lat: 40.7128, lng: -74.0060 },
    total_distance: 45.2,
    total_time: 480,
    job_order: [1, 3, 5],
    efficiency_score: 92
  }
];

export const analytics = {
  routeEfficiency: {
    current: 16.39,
    target: 20,
    improvement: 4.52
  },
  completedJobs: 136,
  activeRoutes: 8,
  avgResponseTime: 24,
  customerSatisfaction: 94.8,
  fuelSavings: 23.4,
  revenueGrowth: 18.2
};

export const chartData = {
  routeEfficiency: [
    { name: 'Mon', efficiency: 85, jobs: 12 },
    { name: 'Tue', efficiency: 92, jobs: 15 },
    { name: 'Wed', efficiency: 88, jobs: 11 },
    { name: 'Thu', efficiency: 95, jobs: 18 },
    { name: 'Fri', efficiency: 89, jobs: 14 },
    { name: 'Sat', efficiency: 91, jobs: 13 },
    { name: 'Sun', efficiency: 87, jobs: 10 }
  ],
  jobTypes: [
    { name: 'Filter Replacement', value: 45, color: '#3b82f6' },
    { name: 'Emergency Repair', value: 25, color: '#ef4444' },
    { name: 'Maintenance', value: 20, color: '#10b981' },
    { name: 'Installation', value: 10, color: '#f59e0b' }
  ],
  monthlyRevenue: [
    { month: 'Jan', revenue: 45000, jobs: 120 },
    { month: 'Feb', revenue: 52000, jobs: 140 },
    { month: 'Mar', revenue: 48000, jobs: 128 },
    { month: 'Apr', revenue: 61000, jobs: 165 },
    { month: 'May', revenue: 55000, jobs: 148 },
    { month: 'Jun', revenue: 67000, jobs: 178 }
  ]
};