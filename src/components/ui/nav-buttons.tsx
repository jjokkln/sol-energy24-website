import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, RefreshCw } from 'lucide-react';

interface NavButtonsProps {
    onBack?: () => void;
    onRestart?: () => void;
    className?: string;
}

export function NavButtons({ onBack, onRestart, className }: NavButtonsProps) {
    return (
        <div className={`flex justify-between w-full max-w-2xl mt-8 px-4 ${className}`}>
            <Button
                variant="ghost"
                onClick={onBack}
                className="text-gray-400 hover:text-black hover:bg-transparent px-0"
            >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Zurück
            </Button>

            <Button
                variant="ghost"
                onClick={onRestart}
                className="text-gray-400 hover:text-black hover:bg-transparent px-0"
            >
                <RefreshCw className="mr-2 w-4 h-4" />
                Neu starten
            </Button>
        </div>
    );
}
