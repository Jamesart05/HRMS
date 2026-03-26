'use client';

import { Icon } from "@iconify/react";
import { attendanceSeries, candidates, dashboardMetrics, departments, employees, events, leaveRequests } from "../lib/hr-data";
import { Badge, PageHeader, SurfaceCard } from "./components/ui";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Workforce operations"
        description="Monitor the core people metrics, pipeline, and actions that matter across hiring, attendance, and leave."
        action={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]">
            <Icon icon="solar:add-circle-bold-duotone" width={18} height={18} />
            New request
          </button>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <SurfaceCard key={metric.label} className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{metric.label}</p>
              <Badge tone={metric.trend === "up" ? "success" : "danger"}>{metric.change}</Badge>
            </div>
            <p className="text-4xl font-semibold text-slate-900">{metric.value}</p>
            <p className="text-sm text-slate-500">{metric.note}</p>
          </SurfaceCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
        <SurfaceCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-900">Attendance mix</p>
              <p className="text-sm text-slate-500">Office, remote, and leave ratios over the last 7 days.</p>
            </div>
            <Badge tone="brand">Weekly</Badge>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-4">
            {attendanceSeries.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-3">
                <div className="flex h-64 w-full items-end justify-center gap-1 rounded-3xl bg-slate-50 px-3 py-4">
                  <div className="w-3 rounded-full bg-violet-500" style={{ height: `${item.present}%` }} />
                  <div className="w-3 rounded-full bg-emerald-400" style={{ height: `${item.remote}%` }} />
                  <div className="w-3 rounded-full bg-amber-300" style={{ height: `${item.leave}%` }} />
                </div>
                <p className="text-sm font-medium text-slate-600">{item.day}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-violet-500" />Present</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-400" />Remote</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-amber-300" />Leave</span>
          </div>
        </SurfaceCard>

        <div className="space-y-6">
          <SurfaceCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">Upcoming events</p>
                <p className="text-sm text-slate-500">Critical operational dates this week.</p>
              </div>
              <Icon icon="solar:calendar-bold-duotone" width={22} height={22} className="text-violet-600" />
            </div>
            <div className="mt-6 space-y-4">
              {events.map((event) => (
                <div key={event.title} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900">{event.title}</p>
                    <p className="text-sm text-slate-500">{event.date}</p>
                  </div>
                  <Badge tone="brand">{event.time}</Badge>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">Top departments</p>
                <p className="text-sm text-slate-500">Teams with the largest active workforce footprint.</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {departments.slice(0, 4).map((department) => (
                <div key={department.name} className="rounded-2xl border border-slate-100 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-900">{department.name}</p>
                    <p className="text-sm text-slate-500">{department.headcount} employees</p>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-violet-500" style={{ width: `${department.budgetUsed}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SurfaceCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-900">Employee spotlight</p>
              <p className="text-sm text-slate-500">Latest workforce status and team placement.</p>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="text-sm text-slate-400">
                <tr>
                  <th className="pb-3 font-medium">Employee</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium">Location</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.slice(0, 5).map((employee) => (
                  <tr key={employee.id} className="border-t border-slate-100 text-sm text-slate-600">
                    <td className="py-4">
                      <p className="font-medium text-slate-900">{employee.name}</p>
                      <p>{employee.role}</p>
                    </td>
                    <td>{employee.department}</td>
                    <td>{employee.location}</td>
                    <td>
                      <Badge
                        tone={
                          employee.status === "Active"
                            ? "success"
                            : employee.status === "Remote"
                              ? "brand"
                              : employee.status === "On Leave"
                                ? "warning"
                                : "neutral"
                        }
                      >
                        {employee.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-900">Pipeline and approvals</p>
              <p className="text-sm text-slate-500">Candidate momentum and leave decisions awaiting review.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-500">Candidate pipeline</p>
              <div className="mt-4 space-y-3">
                {candidates.slice(0, 3).map((candidate) => (
                  <div key={candidate.id} className="rounded-2xl bg-white px-4 py-3">
                    <p className="font-medium text-slate-900">{candidate.name}</p>
                    <p className="text-sm text-slate-500">{candidate.role}</p>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <Badge tone="brand">{candidate.stage}</Badge>
                      <span className="text-slate-500">{candidate.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-500">Leave approvals</p>
              <div className="mt-4 space-y-3">
                {leaveRequests.map((request) => (
                  <div key={request.id} className="rounded-2xl bg-white px-4 py-3">
                    <p className="font-medium text-slate-900">{request.employee}</p>
                    <p className="text-sm text-slate-500">{request.type} · {request.dates}</p>
                    <div className="mt-2">
                      <Badge tone={request.status === "Approved" ? "success" : request.status === "Pending" ? "warning" : "danger"}>
                        {request.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
};

export default Dashboard;
