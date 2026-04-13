import { TDateString } from "../comman.types";

export interface IApplyLeaveForm {
    leaveTypeId: number;
    fromDate: TDateString;
    toDate: TDateString;
    message: string;
}

export interface ILeaveTypeOption {
    id: number;
    code: string;
    name: string;
    isPaid: boolean;
    allowHalfDay: boolean;
}

export type TLeaveDialogMode = "add" | "view" | "edit";
export type TLeaveDialogModeVarient = "history" | "canceled";