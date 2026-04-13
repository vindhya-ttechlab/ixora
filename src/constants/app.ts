export const ROUTES = {
  LOGIN: "/login",
  RESET_PASSWORD: "/reset_password",
  DASHBOARD: "/home",
  APPLY_LEAVE: "/apply-leave",
  LEAVE_APPROVAL: "/leave-approval",
  REIMBURSMENT: "/reimbursement",
  PAYROLL: "/payroll",
  APPRAISAL: "/appraisal",
  CHANGE_PASSWORD: "/change-password",
  FORGET_PASSWORD: "/forget-password",

};

export function getLeaveTabs(isAdmin: boolean) {
  if (isAdmin) {
    return [
      { label: "Pending for Approval", value: "pending" },
      { label: "Approved Leave", value: "approved" },
      { label: "Rejected Leave", value: "rejected" },
    ]
  }
  return [
    { label: "Upcoming Leave", value: "upcoming" },
    { label: "Canceled Leave", value: "canceled" },
    { label: "Leave History", value: "history" },
  ]
}

export const API_ENDPOINTS = {
  API: "/api",
  LEAVE_TYPE: "/leave-type",
  LEAVES: "/leaves",
  APPRAISAL: "/appraisal",
};