import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface SelectionCardProps {
    selected?: boolean;
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
}

export function SelectionCard({
    selected,
    onClick,
    children,
    className
}: SelectionCardProps) {
    return (
        <Card
            onClick={onClick}
            className={cn(
                "cursor-pointer transition-all border-2 flex flex-col items-center justify-center gap-1 sm:gap-3 p-3 sm:p-6 text-center hover:shadow-md",
                selected
                    ? "border-navy border-2 bg-pearl shadow-sm"
                    : "border-transparent bg-white shadow-sm hover:border-amber/40",
                className
            )}
        >
            {children}
        </Card>
    );
}
