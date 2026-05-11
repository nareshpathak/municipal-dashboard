import React from 'react';
import StatCard from './StatCard';
import AnalyticsChart from './AnalyticsChart';
import ActivityTimeline from './ActivityTimeline';
import NotificationPanel from './NotificationPanel';
import QuickAccessGrid from './QuickAccessGrid';
import { Users, UserCheck, IndianRupee, UsersRound, Car } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-8">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard 
          title="कुल कर्मचारी" 
          value="125" 
          subtitle="सक्रिय कर्मचारी" 
          icon={Users} 
          colorClass="text-blue-600" 
          bgColorClass="bg-blue-100" 
        />
        <StatCard 
          title="आज की उपस्थिति" 
          value="98" 
          subtitle="कुल उपस्थित" 
          icon={UserCheck} 
          colorClass="text-green-600" 
          bgColorClass="bg-green-100" 
        />
        <StatCard 
          title="कुल कर संग्रह (इस माह)" 
          value="18,75,430" 
          subtitle="कुल प्राप्त राशि" 
          icon={IndianRupee} 
          colorClass="text-orange-500" 
          bgColorClass="bg-orange-100" 
          valuePrefix="₹"
        />
        <StatCard 
          title="कुल शिकायतें" 
          value="32" 
          subtitle="कुल प्राप्त शिकायतें" 
          icon={UsersRound} 
          colorClass="text-red-500" 
          bgColorClass="bg-red-100" 
        />
        <StatCard 
          title="कुल वाहन" 
          value="18" 
          subtitle="सक्रिय वाहन" 
          icon={Car} 
          colorClass="text-purple-600" 
          bgColorClass="bg-purple-100" 
        />
      </div>

      {/* Analytics and Side Panels Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart occupies 2 columns on large screens */}
        <div className="lg:col-span-2 h-[400px]">
          <AnalyticsChart />
        </div>
        
        {/* Right side panels */}
        <div className="flex flex-col gap-6 h-[400px]">
          <div className="flex-1 overflow-hidden">
            <ActivityTimeline />
          </div>
          <div className="flex-1 overflow-hidden">
            <NotificationPanel />
          </div>
        </div>
      </div>

      {/* Quick Access Modules Grid */}
      <div className="pt-2">
        <QuickAccessGrid />
      </div>
    </div>
  );
}
