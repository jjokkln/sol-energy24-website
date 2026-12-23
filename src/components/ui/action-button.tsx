import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    showIcon?: boolean;
}

export function ActionButton({ children, showIcon = true, className, ...props }: ActionButtonProps) {
    return (
        <Button
            className={cn(
                "btn-premium py-6 px-8 rounded-full text-lg w-full md:w-auto active:scale-95",
                className
            )}
            {...props}
        >
            {children}
            {showIcon && <ArrowRight className="ml-2 w-5 h-5" />}
        </Button>
    );
}
