import { cn } from "@/lib/utils";

interface LeaveCardProps {
    startDate: string;
    endDate: string;
    leaveType: string;
    days: number;
    description: string;
    className?: string;
    variant?: "approved" | "pending" | "rejected" | "history" | "default";
    onClick?: () => void;
}

const variantStyles = {
    default: "bg-default-light border-default-dark",
    approved: "bg-approve-light border-approve-dark",
    rejected: "bg-cancel-light border-cancel-light",
    pending: "bg-pending-light border-pending-dark",
    history: "bg-history-light border-history-dark",
};

const accentStyles = {
    default: "bg-default-dark",
    rejected: "bg-cancel-dark",
    approved: "bg-approve-dark",
    pending: "bg-pending-dark",
    history: "bg-history-dark",
};

export default function LeaveCard({
    startDate,
    endDate,
    leaveType,
    days,
    description,
    className,
    variant = "default",
    onClick,
}: LeaveCardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "relative flex gap-3 rounded-lg p-3 shadow-sm cursor-pointer",
                variantStyles[variant],
                className
            )}
        >
            {/* Accent Bar */}
            <div className={cn(
                "w-1 rounded-full shrink-0",
                accentStyles[variant]
                )}
            />

            {/* Content */}
            <div className="flex flex-col gap-1 min-w-0">
                {/* Dates and Meta*/}
                <div className="text-sm font-semibold text-gray-900 leading-tight">
                    {startDate} to {endDate}, {leaveType}, {days} Day
                    {days > 1 ? "s": ""}
                </div>

                {/* Description */}
                <p className="text-xs text-gray-500 wrap-break-words">
                    {description}
                </p>
            </div>
        </div>
    );
}