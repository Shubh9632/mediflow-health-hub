
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  description,
  icon,
  trend,
  className
}) => {
  return (
    <Card className={cn("border-none shadow-card", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          {icon && <div className="text-hmis-primary">{icon}</div>}
        </div>
        <div className="text-2xl font-bold mb-1">{value}</div>
        {description && (
          <div className="text-sm text-muted-foreground">{description}</div>
        )}
        {trend && (
          <div className={cn(
            "text-xs font-medium flex items-center mt-2",
            trend.isPositive ? "text-hmis-success" : "text-hmis-danger"
          )}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            <span className="text-muted-foreground ml-1">vs. last week</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;
