"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  collection,
  addDoc,
  setDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import {
  Driver,
  Vehicle,
  AttendanceRecord,
  AttendanceStatus,
  DriverTransaction,
} from "../../types/driverOps";
import { calculateLiveSalary } from "../../lib/driverSalaryUtils";

export default function DriverAttendanceModule() {
  const today = new Date().toISOString().slice(0, 10);
  const firstDayOfMonth = `${today.slice(0, 7)}-01`;

  const [activeTab, setActiveTab] = useState<
    "attendance" | "salary" | "drivers" | "vehicles"
  >("attendance");

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [transactions, setTransactions] = useState<DriverTransaction[]>([]);

  // Attendance Form State
  const [attDate, setAttDate] = useState(today);
  const [selectedDriverId, setSelectedDriverId] = useState("");
  const [attStatus, setAttStatus] = useState<AttendanceStatus>("Present");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [savingAtt, setSavingAtt] = useState(false);

  // Salary Filter & Advance Modal State
  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);
  const [advanceModalDriver, setAdvanceModalDriver] = useState<Driver | null>(
    null
  );
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [advanceNote, setAdvanceNote] = useState("");

  // Driver Form State
  const [driverForm, setDriverForm] = useState({
    name: "",
    mobile: "",
    altMobile: "",
    address: "",
    monthlySalary: "",
    joiningDate: today,
    licenseNo: "",
    aadhaarNo: "",
  });

  // Vehicle Form State
  const [vehicleForm, setVehicleForm] = useState({
    vehicleNo: "",
    ownerName: "",
    make: "",
    model: "",
  });

  // Real-time Firestore Listeners
  useEffect(() => {
    const unsubDrivers = onSnapshot(
      query(collection(db, "drivers"), orderBy("name")),
      (snap) => {
        setDrivers(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Driver)));
      }
    );
    const unsubVehicles = onSnapshot(
      query(collection(db, "vehicles"), orderBy("vehicleNo")),
      (snap) => {
        setVehicles(
          snap.docs.map((d) => ({ id: d.id, ...d.data() } as Vehicle))
        );
      }
    );
    const unsubAtt = onSnapshot(collection(db, "attendance"), (snap) => {
      setAttendance(
        snap.docs.map((d) => ({ id: d.id, ...d.data() } as AttendanceRecord))
      );
    });
    const unsubTx = onSnapshot(
      collection(db, "driver_transactions"),
      (snap) => {
        setTransactions(
          snap.docs.map((d) => ({ id: d.id, ...d.data() } as DriverTransaction))
        );
      }
    );

    return () => {
      unsubDrivers();
      unsubVehicles();
      unsubAtt();
      unsubTx();
    };
  }, []);

  // Save Driver
  const handleRegisterDriver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverForm.name || !driverForm.mobile || !driverForm.monthlySalary)
      return;

    await addDoc(collection(db, "drivers"), {
      ...driverForm,
      monthlySalary: Number(driverForm.monthlySalary),
      active: true,
      createdAt: serverTimestamp(),
    });

    setDriverForm({
      name: "",
      mobile: "",
      altMobile: "",
      address: "",
      monthlySalary: "",
      joiningDate: today,
      licenseNo: "",
      aadhaarNo: "",
    });
    alert("Driver registered successfully!");
  };

  // Save Vehicle
  const handleRegisterVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleForm.vehicleNo || !vehicleForm.ownerName) return;

    await addDoc(collection(db, "vehicles"), {
      ...vehicleForm,
      vehicleNo: vehicleForm.vehicleNo.toUpperCase().trim(),
      active: true,
      createdAt: serverTimestamp(),
    });

    setVehicleForm({ vehicleNo: "", ownerName: "", make: "", model: "" });
    alert("Vehicle registered successfully!");
  };

  // Save Daily Attendance
  const handleSaveAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    const driver = drivers.find((d) => d.id === selectedDriverId);
    if (!driver) return alert("Please select a driver");

    if (attStatus === "Present" && !selectedVehicleId) {
      return alert(
        "Present mark karne ke liye Cab / Vehicle select karna zaroori hai!"
      );
    }

    const vehicle = vehicles.find((v) => v.id === selectedVehicleId);
    setSavingAtt(true);

    try {
      const docId = `${attDate}_${driver.id}`;
      await setDoc(doc(db, "attendance", docId), {
        date: attDate,
        driverId: driver.id,
        driverName: driver.name,
        status: attStatus,
        vehicleId: attStatus === "Present" ? vehicle?.id || "" : "",
        vehicleNo: attStatus === "Present" ? vehicle?.vehicleNo || "" : "",
        bhattaPaid: false,
        bhattaAmount: 0,
        markedAt: serverTimestamp(),
      });

      setSelectedDriverId("");
      setSelectedVehicleId("");
      alert(`Attendance saved: ${driver.name} (${attStatus})`);
    } finally {
      setSavingAtt(false);
    }
  };

  // Pay Instant ₹200 Bhatta
  const handlePayBhatta = async (driver: Driver) => {
    const confirmPay = window.confirm(
      `${driver.name} ko ₹200 Bhatta (Date: ${today}) paid mark karna hai?`
    );
    if (!confirmPay) return;

    await addDoc(collection(db, "driver_transactions"), {
      driverId: driver.id,
      driverName: driver.name,
      type: "BHATTA",
      amount: 200,
      date: today,
      note: "Daily Duty Bhatta (Auto ₹200)",
      createdAt: serverTimestamp(),
    });
    alert(`₹200 Bhatta paid to ${driver.name}`);
  };

  // Pay Advance Against Salary
  const handlePayAdvance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advanceModalDriver || !advanceAmount) return;

    await addDoc(collection(db, "driver_transactions"), {
      driverId: advanceModalDriver.id,
      driverName: advanceModalDriver.name,
      type: "ADVANCE",
      amount: Number(advanceAmount),
      date: today,
      note: advanceNote || "Salary Advance",
      createdAt: serverTimestamp(),
    });

    setAdvanceModalDriver(null);
    setAdvanceAmount("");
    setAdvanceNote("");
    alert("Advance payment recorded!");
  };

  // Live Salary Calculation
  const salaryReport = useMemo(
    () =>
      calculateLiveSalary(drivers, attendance, transactions, startDate, endDate),
    [drivers, attendance, transactions, startDate, endDate]
  );

  // CSV Export for Monthly Salary Sheet
  const exportMonthlySheetCSV = () => {
    const headers = [
      "Driver Name",
      "Mobile",
      "Monthly Salary",
      "Present Days",
      "Paid Leave",
      "Absent (Unpaid)",
      "Earned Salary",
      "Advance Deducted",
      "Net Salary Payable",
      "Bhatta Paid (Rs 200/day)",
    ];
    const rows = salaryReport.map((r) => [
      r.driver.name,
      r.driver.mobile,
      r.driver.monthlySalary,
      r.presentDays,
      r.leaveDays,
      r.absentDays,
      r.earnedSalary,
      r.totalAdvance,
      r.netPayable,
      r.totalBhatta,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `Khatu_Rides_Salary_Sheet_${startDate}_to_${endDate}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const todayLogs = attendance.filter((a) => a.date === attDate);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header & Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Khatu Rides — Driver Duty & Live Payroll
            </h1>
            <p className="text-sm text-slate-500">
              Daily Attendance, Cab Mapping, Instant ₹200 Bhatta & Monthly Salary Sheet
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "attendance", label: "1. Daily Attendance" },
              { id: "salary", label: "2. Live Salary & Sheet" },
              { id: "drivers", label: "3. Register Driver" },
              { id: "vehicles", label: "4. Register Cab" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(
                    tab.id as "attendance" | "salary" | "drivers" | "vehicles"
                  )
                }
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-amber-500 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: DAILY ATTENDANCE */}
        {activeTab === "attendance" && (
          <div className="grid md:grid-cols-3 gap-6">
            <form
              onSubmit={handleSaveAttendance}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4"
            >
              <h2 className="font-semibold text-lg text-slate-900">
                Mark Driver Duty
              </h2>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Duty Date
                </label>
                <input
                  type="date"
                  value={attDate}
                  onChange={(e) => setAttDate(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Select Driver
                </label>
                <select
                  value={selectedDriverId}
                  onChange={(e) => setSelectedDriverId(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  required
                >
                  <option value="">-- Driver Chunein --</option>
                  {drivers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.mobile})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Attendance Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Present", "Leave", "Absent"] as AttendanceStatus[]).map(
                    (st) => (
                      <button
                        type="button"
                        key={st}
                        onClick={() => setAttStatus(st)}
                        className={`py-2 rounded-lg text-xs font-semibold border ${
                          attStatus === st
                            ? st === "Present"
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : st === "Leave"
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-rose-600 text-white border-rose-600"
                            : "bg-white text-slate-700 border-slate-300"
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  * Leave: Paid | Absent: Full day salary deduct
                </p>
              </div>

              {attStatus === "Present" && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Select Cab / Vehicle Driven Today
                  </label>
                  <select
                    value={selectedVehicleId}
                    onChange={(e) => setSelectedVehicleId(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                    required
                  >
                    <option value="">-- Cab Number Chunein --</option>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.vehicleNo} — {v.make} {v.model}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={savingAtt}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg text-sm"
              >
                {savingAtt ? "Saving..." : "Save Attendance"}
              </button>
            </form>

            {/* Today's Duty Log Table */}
            <div className="md:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg text-slate-900">
                  Duty Log ({attDate})
                </h2>
                <span className="text-xs bg-slate-100 px-2.5 py-1 rounded-full font-medium">
                  Total Marked: {todayLogs.length}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 border-b">
                    <tr>
                      <th className="py-2.5 px-3">Driver</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Cab Assigned</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {todayLogs.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="py-6 text-center text-slate-400"
                        >
                          Is date par abhi koi attendance mark nahi hui hai.
                        </td>
                      </tr>
                    ) : (
                      todayLogs.map((log) => (
                        <tr key={log.id}>
                          <td className="py-2.5 px-3 font-medium">
                            {log.driverName}
                          </td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-semibold ${
                                log.status === "Present"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : log.status === "Leave"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-rose-100 text-rose-700"
                              }`}
                            >
                              {log.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-xs">
                            {log.vehicleNo || "—"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE SALARY, ADVANCE, BHATTA & MONTHLY SHEET */}
        {activeTab === "salary" && (
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    From Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    To Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <button
                onClick={exportMonthlySheetCSV}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Download Monthly Salary Sheet (CSV)
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 border-b text-xs uppercase">
                  <tr>
                    <th className="py-3 px-3">Driver</th>
                    <th className="py-3 px-3">Monthly</th>
                    <th className="py-3 px-3">P / L / A</th>
                    <th className="py-3 px-3">Generated Salary</th>
                    <th className="py-3 px-3">Advance</th>
                    <th className="py-3 px-3">Net Payable</th>
                    <th className="py-3 px-3">Bhatta Paid</th>
                    <th className="py-3 px-3 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {salaryReport.map((row) => (
                    <tr key={row.driver.id} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-medium">
                        {row.driver.name}
                        <div className="text-xs text-slate-400">
                          {row.driver.mobile}
                        </div>
                      </td>
                      <td className="py-3 px-3">₹{row.driver.monthlySalary}</td>
                      <td className="py-3 px-3 text-xs font-semibold">
                        <span className="text-emerald-600">
                          {row.presentDays}P
                        </span>{" "}
                        / <span className="text-blue-600">{row.leaveDays}L</span>{" "}
                        /{" "}
                        <span className="text-rose-600">{row.absentDays}A</span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-900">
                        ₹{row.earnedSalary}
                      </td>
                      <td className="py-3 px-3 text-rose-600">
                        -₹{row.totalAdvance}
                      </td>
                      <td className="py-3 px-3 font-bold text-emerald-700">
                        ₹{row.netPayable}
                      </td>
                      <td className="py-3 px-3 text-amber-700 font-medium">
                        ₹{row.totalBhatta}
                      </td>
                      <td className="py-3 px-3 text-right space-x-2">
                        <button
                          onClick={() => setAdvanceModalDriver(row.driver)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1.5 rounded text-xs font-medium"
                        >
                          Advance Payment
                        </button>
                        <button
                          onClick={() => handlePayBhatta(row.driver)}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1.5 rounded text-xs font-medium"
                        >
                          Bhatta (₹200)
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: REGISTER DRIVER */}
        {activeTab === "drivers" && (
          <form
            onSubmit={handleRegisterDriver}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-2xl space-y-4"
          >
            <h2 className="font-semibold text-lg text-slate-900">
              Register New Driver
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Driver Full Name *"
                value={driverForm.name}
                onChange={(e) =>
                  setDriverForm({ ...driverForm, name: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Mobile Number *"
                value={driverForm.mobile}
                onChange={(e) =>
                  setDriverForm({ ...driverForm, mobile: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Alternate Number"
                value={driverForm.altMobile}
                onChange={(e) =>
                  setDriverForm({ ...driverForm, altMobile: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="Monthly Salary (₹) *"
                value={driverForm.monthlySalary}
                onChange={(e) =>
                  setDriverForm({
                    ...driverForm,
                    monthlySalary: e.target.value,
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <div>
                <label className="text-[11px] text-slate-500">
                  Date of Joining
                </label>
                <input
                  type="date"
                  value={driverForm.joiningDate}
                  onChange={(e) =>
                    setDriverForm({
                      ...driverForm,
                      joiningDate: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>
              <input
                placeholder="Driving License Number *"
                value={driverForm.licenseNo}
                onChange={(e) =>
                  setDriverForm({
                    ...driverForm,
                    licenseNo: e.target.value.toUpperCase(),
                  })
                }
                className="border rounded-lg px-3 py-2 text-sm self-end"
                required
              />
              <input
                placeholder="Aadhaar Number *"
                maxLength={12}
                value={driverForm.aadhaarNo}
                onChange={(e) =>
                  setDriverForm({ ...driverForm, aadhaarNo: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Full Address *"
                value={driverForm.address}
                onChange={(e) =>
                  setDriverForm({ ...driverForm, address: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Save Driver
            </button>
          </form>
        )}

        {/* TAB 4: REGISTER VEHICLE */}
        {activeTab === "vehicles" && (
          <form
            onSubmit={handleRegisterVehicle}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-2xl space-y-4"
          >
            <h2 className="font-semibold text-lg text-slate-900">
              Register Cab / Vehicle
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Vehicle Number (e.g. CG12BR8035) *"
                value={vehicleForm.vehicleNo}
                onChange={(e) =>
                  setVehicleForm({ ...vehicleForm, vehicleNo: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm uppercase"
                required
              />
              <input
                placeholder="Owner Name *"
                value={vehicleForm.ownerName}
                onChange={(e) =>
                  setVehicleForm({ ...vehicleForm, ownerName: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Vehicle Make (e.g. Maruti Suzuki) *"
                value={vehicleForm.make}
                onChange={(e) =>
                  setVehicleForm({ ...vehicleForm, make: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Vehicle Model (e.g. Ertiga VXi) *"
                value={vehicleForm.model}
                onChange={(e) =>
                  setVehicleForm({ ...vehicleForm, model: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Save Vehicle
            </button>
          </form>
        )}

        {/* ADVANCE PAYMENT POPUP MODAL */}
        {advanceModalDriver && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <form
              onSubmit={handlePayAdvance}
              className="bg-white rounded-xl p-6 max-w-md w-full space-y-4 shadow-xl"
            >
              <h3 className="font-bold text-lg">
                Advance Payment — {advanceModalDriver.name}
              </h3>
              <input
                type="number"
                placeholder="Advance Amount (₹) *"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
                required
              />
              <input
                placeholder="Remark / Reason (Optional)"
                value={advanceNote}
                onChange={(e) => setAdvanceNote(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdvanceModalDriver(null)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg font-medium"
                >
                  Confirm Advance
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}