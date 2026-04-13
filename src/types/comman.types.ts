export type TDateString = string;

export type TIdNumber = number;

export interface IApiMeta {
  message?: string;
}

export interface ISelectOption<T = string | number> {
    label: string;
    value: T;
}