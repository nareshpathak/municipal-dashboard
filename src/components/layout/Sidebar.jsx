import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Wallet, 
  FileText, 
  Building2, 
  Car, 
  Briefcase, 
  Settings, 
  LogOut,
  ChevronDown,
  ChevronRight,
  Menu,
  FileBadge,
  UserCheck
} from 'lucide-react';
import clsx from 'clsx';

const menuItems = [
  {
    id: 'dashboard',
    title: 'डैशबोर्ड',
    icon: LayoutDashboard,
    active: true,
  },
  {
    id: 'admin',
    title: 'प्रबंधन',
    isGroup: true,
    subItems: [
      { id: 'emp', title: 'कर्मचारी प्रबंधन', icon: Users },
      { id: 'att', title: 'उपस्थिति प्रबंधन', icon: UserCheck },
      { id: 'salary', title: 'वेतन प्रबंधन', icon: Wallet },
    ]
  },
  {
    id: 'finance',
    title: 'वित्त एवं लेखा',
    isGroup: true,
    subItems: [
      { id: 'cashbook', title: 'कैशबुक', icon: Wallet },
      { id: 'income', title: 'आय प्रविष्टि', icon: FileText },
      { id: 'expense', title: 'व्यय प्रविष्टि', icon: FileText },
      { id: 'bank', title: 'बैंक विवरण', icon: Building2 },
      { id: 'reports', title: 'रिपोर्ट्स', icon: FileText },
    ]
  },
  {
    id: 'tax',
    title: 'कर प्रबंधन',
    isGroup: true,
    subItems: [
      { id: 'ud_tax', title: 'संपत्ति कर (UD Tax)', icon: Building2 },
      { id: 'taxpayers', title: 'करदाताओं की सूची', icon: Users },
      { id: 'payment', title: 'कर भुगतान', icon: Wallet },
      { id: 'due', title: 'बकाया कर रिपोर्ट', icon: FileText },
    ]
  },
  {
    id: 'public',
    title: 'जन सुविधा',
    isGroup: true,
    subItems: [
      { id: 'complaint', title: 'शिकायत प्रबंधन', icon: Users },
      { id: 'birth', title: 'जन्म प्रमाणपत्र', icon: FileBadge },
      { id: 'death', title: 'मृत्यु प्रमाणपत्र', icon: FileBadge },
      { id: 'building', title: 'निर्माण अनुमति', icon: Building2 },
    ]
  },
  {
    id: 'assets',
    title: 'संपत्ति एवं संसाधन',
    isGroup: true,
    subItems: [
      { id: 'vehicle', title: 'वाहन प्रबंधन', icon: Car },
      { id: 'property', title: 'संपत्ति रजिस्टर', icon: Building2 },
      { id: 'stock', title: 'स्टॉक रजिस्टर', icon: FileText },
    ]
  },
  {
    id: 'work',
    title: 'कार्य एवं टेंडर',
    isGroup: true,
    subItems: [
      { id: 'workorder', title: 'कार्य आदेश (Work Order)', icon: Briefcase },
      { id: 'tender', title: 'टेंडर प्रबंधन', icon: FileText },
    ]
  },
  {
    id: 'other',
    title: 'अन्य',
    isGroup: true,
    subItems: [
      { id: 'notice', title: 'नोटिस / पत्र जनरेटर', icon: FileText },
      { id: 'file_track', title: 'फाइल ट्रैकिंग सिस्टम', icon: FileText },
      { id: 'settings', title: 'सेटिंग्स', icon: Settings },
    ]
  }
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (id) => {
    setOpenGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <div 
        className={clsx(
          "fixed md:static inset-y-0 left-0 z-30 flex flex-col bg-primary text-white transition-all duration-300 transform",
          isOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0 md:w-20 lg:w-64"
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-4 bg-[#061F42] border-b border-[#0a3570]">
          <div className={clsx("flex items-center", (!isOpen && "md:hidden lg:flex") ? "" : "")}>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3 shrink-0">
              <img src="/logo-placeholder.svg" alt="Logo" className="w-6 h-6 object-contain" onError={(e) => { e.target.onerror = null; e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23082B5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'}} />
            </div>
            <span className="font-semibold text-sm leading-tight">नगरपालिका मालपुरा</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1 rounded-md hover:bg-primary-hover">
            <Menu size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <nav className="px-3 space-y-1">
            {menuItems.map((item) => {
              if (item.isGroup) {
                const isGroupOpen = openGroups[item.id];
                return (
                  <div key={item.id} className="pt-2">
                    <div className="px-3 text-xs font-medium text-blue-300 uppercase tracking-wider mb-1 mt-2">
                      {item.title}
                    </div>
                    {item.subItems.map((subItem) => (
                      <button
                        key={subItem.id}
                        className={clsx(
                          "w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors",
                          "hover:bg-primary-hover text-gray-300 hover:text-white group"
                        )}
                      >
                        <subItem.icon size={18} className="mr-3 opacity-70 group-hover:opacity-100 shrink-0" />
                        <span className="flex-1 text-left">{subItem.title}</span>
                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity" />
                      </button>
                    ))}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  className={clsx(
                    "w-full flex items-center px-3 py-2.5 text-sm rounded-md transition-all",
                    item.active 
                      ? "bg-accent-blue text-white shadow-md" 
                      : "hover:bg-primary-hover text-gray-300 hover:text-white"
                  )}
                >
                  <item.icon size={20} className={clsx("mr-3 shrink-0", item.active ? "text-white" : "opacity-70")} />
                  <span className="flex-1 text-left font-medium">{item.title}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-[#0a3570] bg-[#061F42]">
          <button className="w-full flex items-center justify-center px-4 py-2 border border-[#2a4d82] rounded-md text-sm text-gray-300 hover:bg-primary-hover hover:text-white transition-colors">
            <LogOut size={18} className="mr-2" />
            <span>लॉगआउट</span>
          </button>
        </div>
      </div>
    </>
  );
}
