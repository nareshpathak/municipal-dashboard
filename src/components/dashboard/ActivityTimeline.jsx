import React from 'react';
import { UserPlus, IndianRupee, FileText, CheckCircle2 } from 'lucide-react';

const activities = [
  {
    id: 1,
    title: 'शिकायत #CMP/2025/132 दर्ज की गई',
    subtitle: 'द्वारा: रामलाल मीणा',
    date: '24/05/2025',
    time: '10:30 AM',
    icon: UserPlus,
    colorClass: 'text-blue-600',
    bgColorClass: 'bg-blue-100',
  },
  {
    id: 2,
    title: 'कर भुगतान ₹5,230 प्राप्त हुआ',
    subtitle: 'नाम: महेश कुमार, वार्ड नं.- 12',
    date: '24/05/2025',
    time: '10:15 AM',
    icon: IndianRupee,
    colorClass: 'text-green-600',
    bgColorClass: 'bg-green-100',
  },
  {
    id: 3,
    title: 'कर्मचारी राजेश शर्मा की उपस्थिति दर्ज',
    subtitle: '',
    date: '24/05/2025',
    time: '09:45 AM',
    icon: CheckCircle2,
    colorClass: 'text-blue-600',
    bgColorClass: 'bg-blue-100',
  },
  {
    id: 4,
    title: 'कैशबुक में व्यय प्रविष्टि ₹12,500',
    subtitle: 'कार्य: सफाई कार्य',
    date: '24/05/2025',
    time: '09:30 AM',
    icon: IndianRupee,
    colorClass: 'text-orange-600',
    bgColorClass: 'bg-orange-100',
  },
  {
    id: 5,
    title: 'जन्म प्रमाणपत्र जारी किया गया',
    subtitle: 'नाम: बेबी ऑफ राहुल, प्रमाणपत्र नं.- BRC/2025/221',
    date: '24/05/2025',
    time: '09:10 AM',
    icon: FileText,
    colorClass: 'text-purple-600',
    bgColorClass: 'bg-purple-100',
  }
];

export default function ActivityTimeline() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border h-full flex flex-col">
      <h3 className="font-bold text-text-primary mb-5">हाल की गतिविधियाँ</h3>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative flex gap-4">
              {/* Timeline Line */}
              {index !== activities.length - 1 && (
                <div className="absolute left-4 top-10 bottom-[-16px] w-0.5 bg-gray-100"></div>
              )}
              
              {/* Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${activity.bgColorClass}`}>
                <activity.icon size={14} className={activity.colorClass} />
              </div>
              
              {/* Content */}
              <div className="flex-1 pb-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary leading-tight">{activity.title}</h4>
                    {activity.subtitle && (
                      <p className="text-xs text-text-secondary mt-1">{activity.subtitle}</p>
                    )}
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <p className="text-xs text-text-secondary">{activity.date}</p>
                    <p className="text-[10px] text-gray-400">{activity.time}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
