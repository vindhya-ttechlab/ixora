import {
  Home,
  CalendarPlus,
  CheckSquare,
  Wallet,
  Receipt,
  TrendingUp,
} from "lucide-react";

export const ROUTES = {
  LOGIN: "/login",
  RESET_PASSWORD: "/reset_password",
  DASHBOARD: "/home",
  APPLY_LEAVE: "/apply-leave",
  LEAVE_APPROVAL: "/leave-approval",
  REIMBURSMENT: "/reimbursement",
  PAYROLL: "/payroll",
  APPRAISAL: "/appraisal",
};

export const SIDE_BAR_LINKS = [
  {
    id: ROUTES.DASHBOARD,
    label: "Home",
    icon: Home,
    href: ROUTES.DASHBOARD,
  },
  {
    id: "leave-management",
    label: "Leave Management",
    icon: CalendarPlus,
    items: [
      {
        id: ROUTES.LEAVE_APPROVAL,
        label: "Leave Approval",
        href: ROUTES.LEAVE_APPROVAL,
      },
      {
        id: ROUTES.APPLY_LEAVE,
        label: "Apply Leave",
        href: ROUTES.APPLY_LEAVE,
      },
    ],
  },
  {
    id: ROUTES.REIMBURSMENT,
    label: "Reimbursement",
    icon: Wallet,
    href: ROUTES.REIMBURSMENT,
  },
  {
    id: ROUTES.PAYROLL,
    label: "Payroll",
    icon: Receipt,
    href: ROUTES.PAYROLL,
  },
  {
    id: ROUTES.APPRAISAL,
    label: "Appraisal",
    icon: TrendingUp,
    href: ROUTES.APPRAISAL,
  },
];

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