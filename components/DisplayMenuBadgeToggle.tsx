import React from 'react';

export const BadgeToggle: React.FC<{ label: string }> = ({ label }) => (
    <div className="px-2 py-1 rounded bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 text-xs font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">
        {label}
    </div>
);
