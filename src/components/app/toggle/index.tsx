import { cn } from "@/lib/utils";

export interface ToggleOption {
    label: string;
    value: string;
}

interface ToggleProps {
    options: ToggleOption[];
    value: string;
    onChange: (value: string) => void;
    className?: string;
}

export default function Toggle({ options, value, onChange, className }: ToggleProps) {
    return (
        <div className={cn("flex items-center gap-1 bg-toggle-light p-1 rounded-md w-fit", className)}>
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => onChange(option.value)}
                    className={cn(
                        "p-1 text-sm font-medium transition-all rounded-md cursor-pointer",
                        value === option.value
                            ? "bg-toggle-dark text-gray-900 shadow-sm"
                            : "text-gray-600 hover:text-gray-900"
                    )}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
