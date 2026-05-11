import React from 'react';
import ModuleCard from './ModuleCard';
import { 
  Users, 
  UserCheck, 
  Wallet, 
  IndianRupee, 
  MessageSquareWarning, 
  FileBadge, 
  Building2, 
  Car, 
  Briefcase, 
  FileText, 
  Building,
  Box,
  BarChart3
} from 'lucide-react';

const modules = [
  {
    id: 'emp',
    title: 'कर्मचारी प्रबंधन',
    description: 'कर्मचारियों की पूरी जानकारी',
    icon: Users,
    colorClass: 'text-blue-500',
    bgColorClass: 'bg-blue-50',
  },
  {
    id: 'att',
    title: 'उपस्थिति प्रबंधन',
    description: 'दैनिक उपस्थिति विवरण',
    icon: UserCheck,
    colorClass: 'text-green-500',
    bgColorClass: 'bg-green-50',
  },
  {
    id: 'cash',
    title: 'कैशबुक',
    description: 'आय-व्यय का लेखा विवरण',
    icon: Wallet,
    colorClass: 'text-teal-500',
    bgColorClass: 'bg-teal-50',
  },
  {
    id: 'tax',
    title: 'कर संग्रह',
    description: 'संपत्ति कर संग्रह एवं रिपोर्ट',
    icon: IndianRupee,
    colorClass: 'text-orange-500',
    bgColorClass: 'bg-orange-50',
  },
  {
    id: 'comp',
    title: 'शिकायत प्रबंधन',
    description: 'शिकायत दर्ज एवं समाधान',
    icon: MessageSquareWarning,
    colorClass: 'text-purple-500',
    bgColorClass: 'bg-purple-50',
  },
  {
    id: 'birth',
    title: 'जन्म प्रमाणपत्र',
    description: 'जन्म प्रमाणपत्र जारी करें',
    icon: FileBadge,
    colorClass: 'text-purple-500',
    bgColorClass: 'bg-purple-50',
  },
  {
    id: 'death',
    title: 'मृत्यु प्रमाणपत्र',
    description: 'मृत्यु प्रमाणपत्र जारी करें',
    icon: FileBadge,
    colorClass: 'text-indigo-500',
    bgColorClass: 'bg-indigo-50',
  },
  {
    id: 'build',
    title: 'निर्माण अनुमति',
    description: 'नक्शा पास एवं अनुमति',
    icon: Building2,
    colorClass: 'text-amber-600',
    bgColorClass: 'bg-amber-50',
  },
  {
    id: 'veh',
    title: 'वाहन प्रबंधन',
    description: 'वाहन एवं ईंधन विवरण',
    icon: Car,
    colorClass: 'text-blue-500',
    bgColorClass: 'bg-blue-50',
  },
  {
    id: 'work',
    title: 'कार्य आदेश',
    description: 'कार्य आदेश एवं प्रगति',
    icon: Briefcase,
    colorClass: 'text-red-500',
    bgColorClass: 'bg-red-50',
  },
  {
    id: 'tender',
    title: 'टेंडर प्रबंधन',
    description: 'टेंडर आमंत्रण एवं आवंटन',
    icon: FileText,
    colorClass: 'text-orange-500',
    bgColorClass: 'bg-orange-50',
  },
  {
    id: 'prop',
    title: 'संपत्ति रजिस्टर',
    description: 'भूमि/भवन/दुकान विवरण',
    icon: Building,
    colorClass: 'text-green-600',
    bgColorClass: 'bg-green-50',
  },
  {
    id: 'stock',
    title: 'स्टॉक रजिस्टर',
    description: 'सामग्री एवं स्टॉक विवरण',
    icon: Box,
    colorClass: 'text-blue-600',
    bgColorClass: 'bg-blue-50',
  },
  {
    id: 'track',
    title: 'फाइल ट्रैकिंग',
    description: 'फाइल की स्थिति देखें',
    icon: FileText,
    colorClass: 'text-amber-500',
    bgColorClass: 'bg-amber-50',
  },
  {
    id: 'report',
    title: 'रिपोर्ट्स',
    description: 'सभी प्रकार की रिपोर्ट्स',
    icon: BarChart3,
    colorClass: 'text-emerald-500',
    bgColorClass: 'bg-emerald-50',
  }
];

export default function QuickAccessGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {modules.map((module) => (
        <ModuleCard key={module.id} {...module} />
      ))}
    </div>
  );
}
