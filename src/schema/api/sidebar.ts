export interface SidebarLink {
  label: string;
  icon?: string;
  path: string;
  children?: SidebarLink[];
}