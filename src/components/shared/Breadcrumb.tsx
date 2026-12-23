import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center gap-2 text-sm text-black" aria-label="Breadcrumb">
            <Link href="/" className="flex items-center gap-1 hover:text-amber-ink transition-colors">
                <Home className="w-3.5 h-3.5" />
                <span>Start</span>
            </Link>
            {items.map((item, index) => (
                <span key={index} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
                    {item.href ? (
                        <Link href={item.href} className="hover:text-amber-ink transition-colors">
                            {item.label}
                        </Link>
                    ) : (
                        <span className="text-black font-medium">{item.label}</span>
                    )}
                </span>
            ))}
        </nav>
    );
}
