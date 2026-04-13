"use client";

import { useEffect, useState } from "react";
import LeaveCard from "@/src/components/app/leave-card";
import { Button } from "@/src/components/ui/button";
import Toggle, { ToggleOption } from "@/src/components/app/toggle";
import { getLeaveTabs } from "@/src/constants/app";
import DatePicker from "@/src/components/app/custom-date-picker";
import { ApplyLeaveForm } from "./components/applyLeaveForm";
import { fetchLeaveHistory, fetchUpcommingLeave } from "@/src/lib/api/apply-leave/applyLeave.api";
import { ILeaveHistoryResponse, ILeaveResponseBase, IUpcommingLeaveResponse } from "@/src/types/api/leave.types";
import { TLeaveDialogMode, TLeaveDialogModeVarient } from "@/src/types/forms/applyLeaveForm.types";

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

const handleCountDays = (start?: Date| string, end?: Date | string) => {
    if (!start || !end) return 0;
    if (end < start) return 0;
    start = new Date(start);
    end = new Date(start);
    const diffTime = end.getTime() - start.getTime()
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    return diffDays + 1;
}

const handleDateFormat = (inputDate: string) =>{
    const date = new Date(inputDate);
    const formattedDate = new Intl.DateTimeFormat('en-GB',{
        weekday: 'short',
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
    }).format(date).replace(',','.');
    return formattedDate;
}

export default function ApplyLeavePage() {
    const [activeTab, setActiveTab] = useState("upcoming");
    const [leaveFormOpen, setLeaveFormOpen] = useState<boolean>(false);
    const [upcommingLeave, setUpcommingLeave] = useState<IUpcommingLeaveResponse[]>([]);
    const [canceledLeave, setCanceledLeave] = useState([]);
    const [historyLeave, setHistoryLeave] = useState<ILeaveHistoryResponse[]>([]);
    const [dialogMode, setDialogMode] = useState<TLeaveDialogMode>("add");
    const [dialogModeVariant, setDialogModeVariant] = useState<TLeaveDialogModeVarient>("canceled");
    const [selectedLeaveId, setselectedLeaveId] = useState<number | undefined>(undefined);

    const handleUpcommingLeave = async() => {
        try {
            const response = await fetchUpcommingLeave();
            
            if ("error" in response) {
                console.error(response.message || response.error);
                return;
            }

            setUpcommingLeave(response);
            
        } catch (error) {
            console.log(error);
        }
    }

    const handleLeaveHistory = async() => {
        try{
            const response = await fetchLeaveHistory();
            if ("error" in response) {
                console.error(response.error);
                return;
            }
            setHistoryLeave(response);
        }catch(error) {
            console.log(error);
        }
    }

    const handleLeaveMode = (mode:TLeaveDialogMode, leaveId?:number, modeVariant?:TLeaveDialogModeVarient) => {
        setDialogMode(mode);
        setselectedLeaveId(leaveId);
        setLeaveFormOpen(true);
        setDialogModeVariant(modeVariant!);
    };

    useEffect(()=>{
        if(!leaveFormOpen && dialogMode!=="view"){
            handleUpcommingLeave();
            handleLeaveHistory();
        }
    },[leaveFormOpen, dialogMode]);

    return (
        <div className="flex flex-col gap-6">

            <div className="flex  flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="font-montserrat text-xl sm:text-2xl font-semibold">
                    Leave Management
                </h1>
                <Button 
                    onClick={() => {setLeaveFormOpen(true); handleLeaveMode("add")}}
                    className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-lg px-6"
                >
                    Apply Leave
                </Button>
                <ApplyLeaveForm 
                    open={leaveFormOpen} 
                    setOpen={setLeaveFormOpen}
                    mode={dialogMode}
                    leaveId={selectedLeaveId}
                    modeVariant={dialogModeVariant}
                />
            </div>

            <div className="h-px w-full bg-border -mt-4" />

            {/* Main Layout: Row Container */}
            <div className="flex gap-6 flex-col md:flex-row">
                {/* Left side: Main Content Area */}
                <div className="flex-1 bg-white rounded-md border border-gray-100 shadow-sm px-4 py-3 overflow-y-auto max-h-100 min-h-100">
                    <Toggle
                        options={getLeaveTabs(false)}
                        value={activeTab}
                        onChange={setActiveTab}
                        className="mb-4"
                    />

                    <div className="flex flex-col gap-4">

                        {(activeTab === "upcoming") && (
                            upcommingLeave.length > 0 ? (
                                upcommingLeave?.map((leave:any, index:number)=>(
                                    <LeaveCard
                                        key={index}
                                        startDate={handleDateFormat(leave?.fromDate)}
                                        endDate={handleDateFormat(leave?.toDate)}
                                        leaveType={leave?.type}
                                        days={handleCountDays(leave?.fromDate, leave?.toDate)}
                                        description={leave?.reason}
                                        variant={leave?.leaveStatus.toLowerCase() ?? "default"}
                                        onClick={() => {handleLeaveMode("edit", leave?.id)}}
                                    /> 
                                ))
                            ) : (
                                <div className="text-center py-10 text-gray-500">
                                    No leave records found for this category.
                                </div>
                            )
                        )}

                        {(activeTab === "canceled") && (
                            canceledLeave.length>0 ? (
                                canceledLeave?.map((leave:any, index:number)=>(
                                    <LeaveCard
                                        key={index}
                                        startDate={handleDateFormat(leave?.fromDate)}
                                        endDate={handleDateFormat(leave?.toDate)}
                                        leaveType={leave?.type}
                                        days={handleCountDays(leave?.fromDate, leave?.toDate)}
                                        description={leave?.reason}
                                        variant={"rejected"}
                                        onClick={() => {handleLeaveMode("view", leave?.id, "canceled")}}
                                    />
                                )
                            )) : (
                            <div className="text-center py-10 text-gray-500">
                                No leave records found for this category.
                            </div>)
                        )}

                        {(activeTab === "history") && (
                            historyLeave.length > 0 ? (
                                historyLeave?.map((leave:any, index:number)=>(
                                    <LeaveCard
                                        key={index}
                                        startDate={handleDateFormat(leave?.fromDate)}
                                        endDate={handleDateFormat(leave?.toDate)}
                                        leaveType={leave?.type}
                                        days={handleCountDays(leave?.fromDate, leave?.toDate)}
                                        description={leave?.reason}
                                        variant={"history"}
                                        onClick={() => {handleLeaveMode("view", leave?.id, "history")}}
                                    />
                                ))
                            ) : (
                                <div className="text-center py-10 text-gray-500">
                                    No leave records found for this category.
                                </div>
                            )
                        )}

                    </div>
                </div>

                {/* Right side: DatePicker */}
                <div className="w-full md:w-[320px] lg:w-[460px] shrink-0">
                    <div className="bg-white p-4 min-h-[360px]">
                    {/* <DatePicker /> */}
                    {/* Calender /  Summary will go here */}
                    </div>
                </div>
            </div>
        </div>
    );
}
