import React from 'react';

interface ToggleRowProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
}

export const ToggleRow: React.FC<ToggleRowProps> = ({ icon, label, active = false }) => (
    <div className="flex items-center gap-3 py-2 px-1 hover:bg-white/5 rounded cursor-pointer group">
        <div className="text-gray-500 group-hover:text-white transition-colors">
            {icon}
        </div>
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors flex-1">{label}</span>
        {active && <div className="w-2 h-2 rounded-full bg-[#4F83F2]"></div>}
    </div>
);
