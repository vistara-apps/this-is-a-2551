import React from 'react';
import Card from './Card';

const MetricCard = ({ title, value, subtitle, icon: Icon, trend, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-primary',
    accent: 'text-accent',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    danger: 'text-red-600'
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-textSecondary">{title}</h3>
            {Icon && <Icon className={`w-5 h-5 ${colorClasses[color]}`} />}
          </div>
          <div className="mt-2">
            <div className={`text-3xl font-bold ${colorClasses[color]}`}>
              {value}
            </div>
            {subtitle && (
              <div className="text-sm text-textSecondary mt-1">
                {subtitle}
              </div>
            )}
            {trend && (
              <div className={`text-sm mt-2 ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
                {trend.positive ? '↗' : '↘'} {trend.value}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;