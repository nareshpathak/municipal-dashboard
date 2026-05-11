import React from 'react';

const notices = [
  { id: 1, text: 'संपत्ति कर की अंतिम तिथि 31/05/2025', isNew: true },
  { id: 2, text: 'निर्माण अनुमति हेतु ऑनलाइन आवेदन करें', isNew: true },
  { id: 3, text: 'स्वच्छता अभियान दिनांक 28/05/2025', isNew: true },
  { id: 4, text: 'टेंडर आमंत्रित सूचना - पार्क निर्माण कार्य', isNew: true },
  { id: 5, text: 'प्लास्टिक मुक्त अभियान में सहयोग करें', isNew: true },
];

export default function NotificationPanel() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border h-full flex flex-col">
      <h3 className="font-bold text-text-primary mb-4">सूचना / नोटिस</h3>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <ul className="space-y-4">
          {notices.map((notice) => (
            <li key={notice.id} className="flex items-start">
              <span className="mt-1.5 w-1.5 h-1.5 bg-text-primary rounded-full mr-3 shrink-0"></span>
              <p className="text-sm text-text-secondary flex-1 leading-snug pr-2">{notice.text}</p>
              {notice.isNew && (
                <span className="bg-accent-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                  New
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      
      <button className="w-full mt-4 bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 rounded-md transition-colors shadow-sm">
        सभी नोटिस देखें
      </button>
    </div>
  );
}
