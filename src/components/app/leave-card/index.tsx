import { cn } from "@/lib/utils";

interface LeaveCardProps {
    startDate: string;
    endDate: string;
    leaveType: string;
    days: number;
    description: string;
    className?: string;
    variant?: "cancel" | "approve" | "pending" | "history" | "default";
}

const variantStyles = {
    default: "bg-default-light border-default-dark",
    cancel: "bg-cancel-light border-cancel-dark",
    approve: "bg-approve-light border-approve-dark",
    pending: "bg-pending-light border-pending-dark",
    history: "bg-history-light border-history-dark",
};

export default function LeaveCard({
    startDate,
    endDate,
    leaveType,
    days,
    description,
    className,
    variant = "default",
}: LeaveCardProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-1 rounded-lg p-3 border-l-4 shadow-sm",
                variantStyles[variant],
                className
            )}
        >
            <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-gray-900">
                <span>{startDate}</span>
                <span>to</span>
                <span>{endDate},</span>
                <span>{leaveType},</span>
                <span>{days} Days</span>
            </div>
            <p className="text-xs text-gray-500">{description}</p>
        </div>
    );
}