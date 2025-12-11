import React from 'react';

interface statsProps {
    title: string;
    value: string;
    icon: any;
    iconBgColor: string;
};

const StatsCard = ({ title, value, icon: Icon, iconBgColor }: statsProps) => {
    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-md">
            <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">{title}</h3>
            <div className={`p-2 rounded-lg ${iconBgColor}`}>
                <Icon className="w-5 h-5" />
            </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );
};


export default StatsCard;