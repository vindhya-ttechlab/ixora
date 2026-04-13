import { IApplyLeaveRequest, IApplyLeaveResponse, ICancelledLeaveResponse, ILeaveHistoryResponse, IleaveTypeResponse, IUpcommingLeaveResponse } from "@/src/types/api/leave.types";
import { api } from "../../http/api";
import { API_ENDPOINTS } from "@/src/constants/app";
import { ApiResponse } from "@/src/types/api/api-response.types";


export const fetchLeaveTypes = async(): Promise<ApiResponse<IleaveTypeResponse[]>> => {
    const response = await api.get(`${API_ENDPOINTS.API}/leave-types`);
    return response.data;
}
    
export const applyLeave = async (
    payload: IApplyLeaveRequest
): Promise<ApiResponse<IApplyLeaveResponse>> => {
    const response = await api.post(`${API_ENDPOINTS.LEAVES}/save`, payload);
    return response.data;
}

export const fetchUpcommingLeave = async(): Promise<IUpcommingLeaveResponse[]> => {
    const response = await api.get(`${API_ENDPOINTS.LEAVES}/upcoming-leaves`);
    return response.data;
}

export const fetchLeaveHistory = async(): Promise<ILeaveHistoryResponse[]> => {
    const response = await api.get(`${API_ENDPOINTS.LEAVES}/past-leaves`);
    return response.data;
}

export const fetchCancelHistory = async(): Promise<ICancelledLeaveResponse[]> => {
    const response = await api.get(`${API_ENDPOINTS.LEAVES}/cancelled-leaves`);
    return response.data;
}