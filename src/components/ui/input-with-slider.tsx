import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface InputWithSliderProps {
    value: string;
    onChange: (val: string) => void;
    suffix?: string;
}

export function InputWithSlider({ value, onChange, suffix = 'kWh' }: InputWithSliderProps) {
    return (
        <div className="flex items-center justify-center gap-4 bg-white rounded-full border border-gray-200 p-1 shadow-sm w-full max-w-md mx-auto">
            <button
                className="p-2 text-gray-400 hover:text-black transition-colors"
                aria-label="Decrease"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center flex-1">
                <Input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="border-none shadow-none text-center text-lg font-medium focus-visible:ring-0 w-full bg-transparent p-0"
                />
                {suffix && <span className="text-black ml-1">{suffix}</span>}
            </div>

            <button
                className="p-2 text-gray-400 hover:text-black transition-colors"
                aria-label="Increase"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
}
