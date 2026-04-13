export interface IDatePickerInputProps {
    value?: Date
    placeholder?: string;
    label?: string;
    onDateChange?: (date: Date | undefined, vlaue: string) => void
    fromToday?:boolean;
    readOnly?:boolean;
}