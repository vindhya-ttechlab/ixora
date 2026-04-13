import { TDateString } from "../comman.types";

export interface IleaveTypeResponse {
    leaveTypeId: number;
    typeCode: string;
    typeName: string;
    description: string;
    numberOfDays: number;
    isActive: boolean;
    isCarryForwardAllowed: boolean;
    maxCarryForwardDays: number | null;
    requiresApproval: boolean;
    advanceNoticeDays: number | null;
    medicalCertRequiredAfterDays: number | null;
    applicableGender: string | null;
    minAge: number | null;
    maxAge: number | null;
    expiryDays: number | null;
    isPaid: boolean;
    allowHalfDay: boolean | null;
    maxPerMonth: number | null;
    minHoursForComp: number | null;
}

export interface IApplyLeaveRequest {
    id: number | null;
    leaveTypeId: number;
    fromDate: TDateString | null;
    toDate: TDateString | null;
    reason: string;
}

export interface IApplyLeaveResponse {
    data: string;
}

export interface ILeaveResponseBase {
  id: number;
  fromDate: string;
  toDate: string;
  reason: string;
  leaveTypeId: number;
  leaveTypeCode: string | null;
  type: string;
  employeeId: number;
  employeeName: string | null;
  approver: string | null;
  approverName: string | null;
  approvedDate: string | null;
  appliedDate: string;
  isActive: boolean;
  leaveStatus: string;
  numberOfDays: number | null;
  comment: string | null;
  requiresMedicalCertificate: boolean | null;
  documentUrl: string | null;
}

export type IUpcommingLeaveResponse = ILeaveResponseBase;

export type ICancelledLeaveResponse = ILeaveResponseBase;

export type ILeaveHistoryResponse = IleaveTypeResponse;