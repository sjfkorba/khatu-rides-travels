export type AttendanceStatus = "Present" | "Absent" | "Leave";

export interface Driver {
  id: string;
  name: string;
  mobile: string;
  altMobile?: string;
  address: string;
  monthlySalary: number;
  joiningDate: string;
  licenseNo: string;
  aadhaarNo: string;
  active: boolean;
}

export interface Vehicle {
  id: string;
  vehicleNo: string;
  ownerName: string;
  make: string;
  model: string;
  active: boolean;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  driverId: string;
  driverName: string;
  status: AttendanceStatus;
  vehicleId?: string;
  vehicleNo?: string;
  bhattaPaid: boolean;
  bhattaAmount: number;
}

export interface DriverTransaction {
  id: string;
  driverId: string;
  driverName: string;
  type: "ADVANCE" | "BHATTA";
  amount: number;
  date: string; // YYYY-MM-DD
  note?: string;
}