import { FilterStatus } from "./filter-status";

export type ItemProps = {
    id: number;
    description: string;
    isActive: FilterStatus;
}[];