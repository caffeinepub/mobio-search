import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Report {
    status: PhoneStatus;
    contactName: string;
    imei: string;
    dateReported: Time;
    contactEmail: string;
    details: string;
    brand: string;
}
export enum PhoneStatus {
    found = "found",
    stolen = "stolen",
    recovered = "recovered",
    lost = "lost"
}
export interface backendInterface {
    deleteReport(imei: string): Promise<void>;
    getAllReports(): Promise<Array<Report>>;
    getAllReportsByDate(): Promise<Array<Report>>;
    getAllReportsByStatus(): Promise<Array<Report>>;
    reportPhone(imei: string, brand: string, contactName: string, contactEmail: string, details: string, status: PhoneStatus): Promise<void>;
    searchByIMEI(imei: string): Promise<Report>;
    updateReportStatus(imei: string, newStatus: PhoneStatus): Promise<void>;
}
