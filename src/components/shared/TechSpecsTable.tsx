import { cn } from "@/lib/utils";

interface SpecItem {
    label: string;
    value: string;
}

interface TechSpecsTableProps {
    title?: string;
    specs: SpecItem[];
    className?: string;
}

export function TechSpecsTable({ title = "Technische Details", specs, className }: TechSpecsTableProps) {
    return (
        <div className={cn("bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", className)}>
            <div className="bg-sol-grey-100/50 px-4 md:px-6 py-3 md:py-4 border-b border-gray-100">
                <h3 className="font-heading font-bold text-base md:text-lg text-navy">{title}</h3>
            </div>
            <div className="divide-y divide-gray-100">
                {specs.map((spec, index) => (
                    <div key={index} className="grid grid-cols-2 px-4 md:px-6 py-3 md:py-4 hover:bg-gray-50/50 transition-colors">
                        <span className="text-sm md:text-base text-black font-medium">{spec.label}</span>
                        <span className="text-sm md:text-base text-black font-semibold text-right">{spec.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
