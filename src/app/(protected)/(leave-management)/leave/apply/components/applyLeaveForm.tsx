import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { DatePickerInput } from "@/src/components/app/Date-picker-with-input";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Textarea } from "@/src/components/ui/textarea";
import { useEffect, useMemo, useState } from "react";
import {
  applyLeave,
  fetchLeaveTypes,
} from "@/src/lib/api/apply-leave/applyLeave.api";
import {
  IApplyLeaveRequest,
  ILeaveResponseBase,
  IleaveTypeResponse,
} from "@/src/types/api/leave.types";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";
import { AlertCircleIcon, AlertTriangleIcon, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const LEAVE_UPCOMMING = [
  {
    id: 1,
    fromDate: "2026-01-07",
    toDate: "2026-01-09",
    reason: "Testing 001",
    leaveTypeId: 1,
    leaveTypeCode: null,
    type: "Earned Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: null,
    appliedDate: "2026-01-19T15:06:53.00035",
    isActive: true,
    leaveStatus: "Pending",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
  {
    id: 2,
    fromDate: "2026-01-14",
    toDate: "2026-01-15",
    reason: "testing001",
    leaveTypeId: 1,
    leaveTypeCode: null,
    type: "Earned Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: "2026-01-20T17:15:47.149611",
    appliedDate: "2026-01-19T15:08:42.643478",
    isActive: true,
    leaveStatus: "Rejected",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
  {
    id: 3,
    fromDate: "2026-01-18",
    toDate: "2026-01-20",
    reason: "test",
    leaveTypeId: 3,
    leaveTypeCode: null,
    type: "Maternity Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: null,
    appliedDate: "2026-01-19T15:12:54.736052",
    isActive: true,
    leaveStatus: "Pending",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
  {
    id: 4,
    fromDate: "2026-01-21",
    toDate: "2026-01-29",
    reason: "Very Sick",
    leaveTypeId: 2,
    leaveTypeCode: null,
    type: "Sick Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: null,
    appliedDate: "2026-01-19T16:35:56.217358",
    isActive: true,
    leaveStatus: "Pending",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
  {
    id: 5,
    fromDate: "2026-01-22",
    toDate: "2026-01-29",
    reason: "Testing 002",
    leaveTypeId: 6,
    leaveTypeCode: null,
    type: "Compensatory Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: null,
    appliedDate: "2026-01-19T17:45:06.042143",
    isActive: true,
    leaveStatus: "Pending",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
  {
    id: 6,
    fromDate: "2026-01-21",
    toDate: "2026-01-22",
    reason: "Testing 003",
    leaveTypeId: 1,
    leaveTypeCode: null,
    type: "Earned Leave",
    employeeId: 9,
    employeeName: null,
    approver: null,
    approverName: null,
    approvedDate: null,
    appliedDate: "2026-01-20T12:32:19.86623",
    isActive: true,
    leaveStatus: "Pending",
    numberOfDays: null,
    comment: null,
    requiresMedicalCertificate: null,
    documentUrl: null,
  },
];

type RegistrationDialogProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  mode?: "edit" | "view" | "add";
  modeVariant?: "canceled" | "history";
  leaveId?: number;
};

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export const ApplyLeaveForm: React.FC<RegistrationDialogProps> = ({
  open,
  setOpen,
  mode = "add",
  modeVariant = "history",
  leaveId,
}) => {
  const [leaveTypes, setLeaveTypes] = useState<IleaveTypeResponse[]>([]);
  const [selectedLeaveType, setSelectedLeaveType] =
    useState<IleaveTypeResponse | null>(null);
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [totalDays, setTotalDays] = useState<number>(0);
  const [isDistructiveAlert, setIsDistructiveAlert] = useState(false);
  const [isWarningAlert, setIsWarningAlert] = useState(false);
  const [message, setMessage] = useState("");
  const [leaveData, setLeaveData] = useState<ILeaveResponseBase | null>(null);
  const [isDeleteScreen, setIsDeleteScreen] = useState(false);

  const isReadOnly: boolean = mode === "view";

  const getLeaveData = async () => {
    // TODO: API to be called
    const response = LEAVE_UPCOMMING.find((data) => data?.id === leaveId!);
    setLeaveData(response || null);
  };

  const toBackendDate = (date: Date): string | null => {
    if (!date) return null;
    return date.toISOString().split("T")[0];
  };

  const getLeaveTypes = async () => {
    const response = await fetchLeaveTypes();

    if ("error" in response) {
      console.error(response.message || response.error);
      return;
    }

    const activeLeaveTypes = response.data.filter(
      (leaveType) => leaveType.isActive,
    );
    setLeaveTypes(activeLeaveTypes);
  };

  const handleSelectLeaveType = (value: string) => {
    const selected =
      leaveTypes.find(
        (leaveType) => leaveType.leaveTypeId.toString() === value,
      ) || null;

    setSelectedLeaveType(selected);
  };

  const handleCountDays = (start?: Date, end?: Date) => {
    if (!start || !end) return 0;
    if (end < start) return 0;

    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return diffDays + 1;
  };

  const handleSave = async () => {
    const payload: IApplyLeaveRequest = {
      id: mode === "edit" ? leaveData?.id || null : null,
      leaveTypeId: selectedLeaveType!.leaveTypeId,
      fromDate: toBackendDate(startDate!),
      toDate: toBackendDate(endDate!),
      reason: message.trim(),
    };

    try {
      const response = await applyLeave(payload);
      if ("error" in response) {
        console.log(response.error || response.message);
        return;
      }

      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = () => {
    console.log("...TODO: Delete API");
    setOpen(false);
  };

  const resetForm = () => {
    setSelectedLeaveType(null);
    setStartDate(undefined);
    setEndDate(undefined);
    setTotalDays(0);
    setMessage("");
    setIsDistructiveAlert(false);
    setIsWarningAlert(false);
    setLeaveData(null);
    setIsDeleteScreen(false);
  };

  useEffect(() => {
    if (!open) {
      resetForm();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    getLeaveTypes();

    if (leaveData !== undefined) getLeaveData();
  }, [open]);

  useEffect(() => {
    setTotalDays(handleCountDays(startDate, endDate));
  }, [startDate, endDate]);

  useEffect(() => {
    if (!selectedLeaveType || totalDays <= 0) {
      setIsDistructiveAlert(false);
      return;
    }

    setIsDistructiveAlert(
      selectedLeaveType.numberOfDays > 0 &&
        totalDays > selectedLeaveType.numberOfDays,
    );
  }, [totalDays, selectedLeaveType]);

  useEffect(() => {
    if (!selectedLeaveType || totalDays <= 0) {
      setIsWarningAlert(false);
      return;
    }

    setIsWarningAlert(totalDays > 3);
  }, [totalDays, selectedLeaveType]);

  useEffect(() => {
    if (!leaveData || !leaveTypes.length) return;
    handleSelectLeaveType(leaveData?.leaveTypeId.toString());
    setStartDate(new Date(leaveData.fromDate));
    setEndDate(new Date(leaveData.toDate));
    setMessage(leaveData.reason || "");
  }, [leaveData, leaveTypes]);

  const isBaseValid = Boolean(
    selectedLeaveType &&
    startDate &&
    endDate &&
    totalDays > 0 &&
    message.trim().length > 0,
  );

  const isEdited = useMemo(() => {
    if (!leaveData) return false;
    if (!startDate || !endDate || !selectedLeaveType) return false;

    return (
      selectedLeaveType?.leaveTypeId !== leaveData.leaveTypeId ||
      toBackendDate(startDate) !== leaveData.fromDate ||
      toBackendDate(endDate) !== leaveData?.toDate ||
      message.trim() !== (leaveData.reason ?? "")
    );
  }, [selectedLeaveType, startDate, endDate, message, leaveData]);

  const isFormValid = mode === "edit" ? isBaseValid && isEdited : isBaseValid;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="
                    w-[92vw]
                    max-w-160!
                    md:w-[80vw]
                    lg:w-[700px]
                    rounded-2xl
                "
      >
        {!isDeleteScreen ? (
          <>
            <DialogHeader>
              <DialogTitle>
                {(mode === "add" && "Appply Leave") ||
                  (mode === "edit" && "Edit Apply Leave") ||
                  (mode === "view" &&
                    modeVariant === "history" &&
                    "Leave History") ||
                  (mode === "view" &&
                    modeVariant === "canceled" &&
                    "Canceled Leave")}
              </DialogTitle>
            </DialogHeader>

            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label> Leave Type</Label>
                <Select
                  onValueChange={handleSelectLeaveType}
                  value={selectedLeaveType?.leaveTypeId.toString()}
                >
                  <SelectTrigger className={cn(
                      "w-full h-10",
                      (selectedLeaveType || isReadOnly) && "bg-[#E5E5E5] text-black [&_svg]:text-black [&_svg]:opacity-100",
                      isReadOnly && "disabled:opacity-100",
                      selectedLeaveType && "**:text-black"
                    )}
                    disabled={isReadOnly}
                  >
                    <SelectValue placeholder="Select Leave Type" />
                  </SelectTrigger>

                  <SelectContent
                    sideOffset={-4}
                    side="bottom"
                    avoidCollisions={false}
                    position="popper"
                  >
                    {leaveTypes.map((leaveType) => (
                      <SelectItem
                        key={leaveType.leaveTypeId}
                        value={leaveType.leaveTypeId.toString()}
                      >
                        {leaveType.typeName}
                      </SelectItem>
                    ))}
                  </SelectContent>

                </Select>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center px-5 py-3 bg-gray-300 rounded-2xl">
                <span>Number of Days:</span>
                <span className="font-bold whitespace-nowrap">
                  {`${selectedLeaveType?.numberOfDays ?? "NN"} Days`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[2fr_2fr_1fr] gap-4 items-center">
                <DatePickerInput
                  value={startDate}
                  placeholder="Pick Start Date"
                  onDateChange={(date) => {
                    setStartDate(date);
                  }}
                  fromToday={true}
                  readOnly={isReadOnly}
                />

                <DatePickerInput
                  value={endDate}
                  placeholder="Pick End Date"
                  onDateChange={(date) => {
                    setEndDate(date);
                  }}
                  fromToday={true}
                  readOnly={isReadOnly}
                />

                <div className="flex items-center justify-center h-10 bg-gray-300 rounded-2xl text-sm font-medium">
                  {totalDays > 0 ? `${totalDays} days` : "n day"}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Message</Label>
                <Textarea
                  value={message}
                  placeholder="Type your message here."
                  className={cn(
                    mode !== "view" ? "resize-y" : "resize-none",
                    "max-h-40",
                  )}
                  onChange={(e) => setMessage(e.target.value)}
                  readOnly={isReadOnly}
                />
              </div>

              {mode === "view" && (
                <div className="grid gap-2">
                  <Label>Manager Comment</Label>
                  <Textarea
                    value={leaveData?.comment || "No comment from manager"}
                    placeholder="No comment from manager"
                    readOnly={isReadOnly}
                    className={cn(modeVariant==="canceled" ? "bg-destructive/10" : "","resize-none")}
                  />
                </div>
              )}

              {isDistructiveAlert && (
                <Alert variant="destructive" className="bg-destructive/10">
                  <AlertCircleIcon />
                  <p className="text-black">
                    <span className="font-semibold"> Insuffient balance. </span>
                    Send request to HR for review (may require LOP).
                  </p>
                </Alert>
              )}

              {isWarningAlert && (
                <Alert
                  variant="default"
                  className="bg-[#FEF8E5] text-[#F5BB00]"
                >
                  <AlertTriangleIcon />
                  <p className="text-black">
                    <span className="font-semibold">
                      {" "}
                      {"Extended Leave (> 3 days)."}{" "}
                    </span>
                    Send request to HR for approval.
                  </p>
                </Alert>
              )}

              {!(totalDays > 0) && endDate && startDate && (
                <Alert variant="destructive" className="bg-destructive/10">
                  <AlertTriangleIcon />
                  <p className="text-black">
                    End date is greater than start date.
                  </p>
                </Alert>
              )}

              {mode === "edit" && (
                <Alert variant="default" className="bg-[#E6EFF7] text-primary">
                  <AlertCircleIcon />
                  <p className="text-black">
                    updating this leave will require re-approval from your
                    manager.
                  </p>
                </Alert>
              )}
            </div>

            <DialogFooter
              className={cn(
                "flex flex-col sm:flex-row gap-3 w-full",
                mode === "edit" ? "sm:justify-between" : "sm:justify-end",
              )}
            >
              {/* LEFT Action */}
              {mode === "edit" && (
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => setIsDeleteScreen(true)}
                >
                  <Trash2 />
                  Delete Leave
                </Button>
              )}
              <div className="flex flex-col sm:flex-row gap-3">
                <DialogClose asChild>
                  <Button variant={"outline"} className="w-full sm:w-auto">
                    {mode === "view" ? "close" : "Cancel"}
                  </Button>
                </DialogClose>
                {mode !== "view" && (
                  <Button
                    type="submit"
                    className="bg-blue-700 font-light w-full sm:w-auto"
                    onClick={() => {
                      handleSave();
                    }}
                    disabled={!isFormValid}
                  >
                    {mode === "edit" ? "Edit Leave" : "Apply Leave"}
                  </Button>
                )}
              </div>
            </DialogFooter>
          </>
        ) : (
          <>
            <div className="m-3 flex flex-col gap-3">
              {/* Caustion Message */}
              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="text-destructive bg-[#FEEDED] rounded-full p-2">
                    <AlertTriangleIcon size={70} strokeWidth={1} />
                  </div>
                  <div className="font-bold">Delete Leave Request?</div>
                  <div className="font-light">
                    Are you sure you want to delete this leave request? This
                    Action cannot be undone
                  </div>
                </div>
              </div>

              {/* Leave Details */}
              <div className="bg-[#E5E7EF] rounded-xl px-4 py-2 gap-3">
                <h2 className="font-semibold">Leave Details</h2>
                <div className="px-1">
                  <div className="flex justify-between font-light">
                    <div>Leave Type:</div>
                    <div className="text-[14px] font-bold">
                      {selectedLeaveType?.typeName}
                    </div>
                  </div>
                  <div className="flex justify-between font-light">
                    <div>Duration:</div>
                    <div className="text-[14px] font-bold">
                      {` ${totalDays} Day${totalDays > 1 ? "s" : ""}`}
                    </div>
                  </div>
                  <div className="flex justify-between font-light">
                    <div>Period:</div>
                    <div className="text-[14px] font-bold">
                      {formatDate(startDate) + " - " + formatDate(endDate)}
                    </div>
                  </div>
                  <div className="flex justify-between font-light">
                    <div>Reason:</div>
                    <div className="text-[14px] font-bold">{message}</div>
                  </div>
                </div>
              </div>

              {/* Alert Message */}
              <div>
                <Alert
                  variant="destructive"
                  className="bg-destructive/10 gap-5"
                >
                  <AlertCircleIcon />
                  <p className="text-black">
                    Once deleted, You&apos;ll need to reapply if you still need
                    this leave.
                  </p>
                </Alert>
              </div>
            </div>

            <DialogFooter className="flex flex-col sm:flex-row gap-3 w-full justify-between sm:justify-around">
              <Button
                variant={"outline"}
                className="flex-1 w-full"
                onClick={() => setIsDeleteScreen(false)}
              >
                Back
              </Button>
              <DialogClose asChild>
                <Button
                  type="submit"
                  variant={"destructive"}
                  className="font-light flex-1"
                  onClick={() => {
                    handleDelete();
                  }}
                >
                  <Trash2 />
                  Delete Leave
                </Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};