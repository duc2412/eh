'use client';

import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

export interface NotificationProps {
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    onClose: () => void;
    duration?: number;
}

export default function Notification({ type, message, onClose, duration = 3000 }: NotificationProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const icons = {
        success: <CheckCircle className="w-6 h-6 text-[#00B0B9]" />,
        error: <XCircle className="w-6 h-6 text-red-600" />,
        warning: <AlertCircle className="w-6 h-6 text-yellow-600" />,
        info: <AlertCircle className="w-6 h-6 text-blue-600" />,
    };

    const bgColors = {
        success: 'bg-[#e0f7f8] border-[#99e3e6]',
        error: 'bg-red-50 border-red-200',
        warning: 'bg-yellow-50 border-yellow-200',
        info: 'bg-blue-50 border-blue-200',
    };

    return (
        <div className={`fixed top-4 right-4 z-9999 min-w-[300px] max-w-md ${bgColors[type]} border-2 rounded-lg shadow-lg p-4 flex items-start gap-3 animate-slide-in`}>
            {icons[type]}
            <p className="flex-1 text-gray-800 text-sm">{message}</p>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors"><X className="w-5 h-5" /></button>
        </div>
    );
}
