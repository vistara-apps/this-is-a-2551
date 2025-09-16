import React from 'react';
import { MapPin, Navigation, Clock, Truck } from 'lucide-react';
import Card from './Card';
import { technicians, serviceJobs } from '../data/mockData';

const RouteMap = () => {
  return (
    <Card className="p-6 h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-textPrimary">Live Route Tracking</h3>
        <div className="flex items-center space-x-2">
          <div className="flex items-center text-sm text-textSecondary">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            Active Routes: 8
          </div>
        </div>
      </div>
      
      {/* Simulated map area */}
      <div className="relative bg-gray-100 rounded-lg h-72 overflow-hidden">
        {/* Map background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
          <svg className="w-full h-full opacity-20" viewBox="0 0 400 300">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#cbd5e1" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Route lines */}
        <svg className="absolute inset-0 w-full h-full">
          <path 
            d="M 80 60 Q 150 80 220 100 Q 280 120 320 140" 
            stroke="#3b82f6" 
            strokeWidth="3" 
            fill="none"
            strokeDasharray="5,5"
          />
          <path 
            d="M 60 180 Q 120 160 180 170 Q 240 180 300 190" 
            stroke="#10b981" 
            strokeWidth="3" 
            fill="none"
            strokeDasharray="5,5"
          />
        </svg>

        {/* Technician markers */}
        <div className="absolute top-12 left-16 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-blue-500 text-white p-2 rounded-full shadow-lg">
            <Truck className="w-4 h-4" />
          </div>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs font-medium">
            Mike J.
          </div>
        </div>

        <div className="absolute top-36 left-12 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-green-500 text-white p-2 rounded-full shadow-lg">
            <Truck className="w-4 h-4" />
          </div>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs font-medium">
            Sarah C.
          </div>
        </div>

        {/* Job markers */}
        <div className="absolute top-20 right-20 transform translate-x-1/2 -translate-y-1/2">
          <div className="bg-red-500 text-white p-2 rounded-full shadow-lg">
            <MapPin className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute bottom-16 right-24 transform translate-x-1/2 translate-y-1/2">
          <div className="bg-yellow-500 text-white p-2 rounded-full shadow-lg">
            <MapPin className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Route stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-lg font-semibold text-textPrimary">32.4mi</div>
          <div className="text-xs text-textSecondary">Total Distance</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-textPrimary">4.2hrs</div>
          <div className="text-xs text-textSecondary">Est. Time</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-accent">23%</div>
          <div className="text-xs text-textSecondary">Efficiency Gain</div>
        </div>
      </div>
    </Card>
  );
};

export default RouteMap;