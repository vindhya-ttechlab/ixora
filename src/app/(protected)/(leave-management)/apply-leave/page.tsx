"use client";

import { useState } from "react";
import LeaveCard from "@/src/components/app/leave-card";
import { Button } from "@/src/components/ui/button";
import Toggle, { ToggleOption } from "@/src/components/app/toggle";
import { getLeaveTabs } from "@/src/constants/app";
import DatePicker from "@/src/components/app/custom-date-picker";

const LEAVE_DATA: Record<string, any[]> = {
    upcoming: [
        {
            startDate: "Mon. 15/2/2026",
            endDate: "Wed. 17/2/2026",
            leaveType: "Sick Leave",
            days: 3,
            description: "Feeling unwell, need rest.",
            variant: "pending",
        },
    ],
    canceled: [
        {
            startDate: "Fri. 05/2/2026",
            endDate: "Fri. 05/2/2026",
            leaveType: "Casual Leave",
            days: 1,
            description: "Personal reasons, but unfortunately had to cancel.",
            variant: "cancel",
        },
    ],
    history: [
        {
            startDate: "Mon. 09/2/2026",
            endDate: "Mon. 09/2/2026",
            leaveType: "Casual Leave",
            days: 1,
            description: "Personal leave due to some official documentation",
            variant: "history",
        },
        {
            startDate: "Wed. 11/2/2026",
            endDate: "Thu 12/2/2026",
            leaveType: "Sick Leave",
            days: 2,
            description: "Event Description",
            variant: "history",
        },
        {
            startDate: "Wed. 11/2/2026",
            endDate: "Thu 12/2/2026",
            leaveType: "Paid Leave",
            days: 2,
            description: "Personal leave due to some official documentation",
            variant: "history",
        },
    ],
};

export default function ApplyLeavePage() {
    const [activeTab, setActiveTab] = useState("history");

    return (
        <div className="flex flex-col gap-6">

            <div className="flex items-center justify-between">
                <h1 className="font-montserrat text-[24px] leading-[32px] font-semibold tracking-[-0.02em]">
                    Leave Management
                </h1>
                <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-lg px-6">
                    Apply Leave
                </Button>
            </div>

            <div className="h-px w-full bg-border -mt-4" />

            {/* Main Layout: Row Container */}
            <div className="flex gap-6 items-start">
                {/* Left side: Main Content Area */}
                <div className="bg-white rounded-md border border-gray-100 shadow-sm px-4 py-3 min-h-[600px] flex-1 max-w-[55%]">
                    <Toggle
                        options={getLeaveTabs(false)}
                        value={activeTab}
                        onChange={setActiveTab}
                        className="mb-3"
                    />

                    <div className="flex flex-col gap-4 w-full">
                        {LEAVE_DATA[activeTab]?.map((leave: any, index: number) => (
                            <LeaveCard
                                key={index}
                                startDate={leave.startDate}
                                endDate={leave.endDate}
                                leaveType={leave.leaveType}
                                days={leave.days}
                                description={leave.description}
                                variant={leave.variant}
                            />
                        ))}
                        {LEAVE_DATA[activeTab]?.length === 0 && (
                            <div className="text-center py-10 text-gray-500">
                                No leave records found for this category.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right side: DatePicker */}
                {/* <div className="shrink-0">
                    <DatePicker />
                </div> */}
            </div>
        </div>
    );
}
