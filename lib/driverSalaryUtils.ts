import { Driver, AttendanceRecord, DriverTransaction } from "../types/driverOps";

export function getDaysInMonth(dateStr: string): number {
  const [year, month] = dateStr.split("-").map(Number);
  return new Date(year, month, 0).getDate();
}

export interface DriverSalarySummary {
  driver: Driver;
  presentDays: number;
  leaveDays: number;
  absentDays: number;
  perDayRate: number;
  earnedSalary: number;
  totalAdvance: number;
  totalBhatta: number;
  netPayable: number;
}

export function calculateLiveSalary(
  drivers: Driver[],
  attendance: AttendanceRecord[],
  transactions: DriverTransaction[],
  startDate: string,
  endDate: string
): DriverSalarySummary[] {
  const daysInRefMonth = getDaysInMonth(
    startDate || new Date().toISOString().slice(0, 10)
  );

  return drivers.map((driver) => {
    const driverAtt = attendance.filter(
      (a) => a.driverId === driver.id && a.date >= startDate && a.date <= endDate
    );

    const presentDays = driverAtt.filter((a) => a.status === "Present").length;
    const leaveDays = driverAtt.filter((a) => a.status === "Leave").length;
    const absentDays = driverAtt.filter((a) => a.status === "Absent").length;

    const perDayRate = driver.monthlySalary / daysInRefMonth;
    // Leave is PAID; Absent is completely DEDUCTED
    const payableDays = presentDays + leaveDays;
    const earnedSalary = Math.round(payableDays * perDayRate);

    const driverTx = transactions.filter(
      (t) => t.driverId === driver.id && t.date >= startDate && t.date <= endDate
    );

    const totalAdvance = driverTx
      .filter((t) => t.type === "ADVANCE")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const totalBhatta = driverTx
      .filter((t) => t.type === "BHATTA")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);

    const netPayable = earnedSalary - totalAdvance;

    return {
      driver,
      presentDays,
      leaveDays,
      absentDays,
      perDayRate: Math.round(perDayRate),
      earnedSalary,
      totalAdvance,
      totalBhatta,
      netPayable,
    };
  });
}