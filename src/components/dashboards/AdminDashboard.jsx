"use client";

import { useEffect, useState } from "react";
import { BarChart3, CreditCard, Users } from "lucide-react";
import { toast } from "sonner";
import { AdminDoctorVerification } from "@/components/doctors/AdminDoctorVerification";
import { requestServerApi } from "@/lib/server-api";

const roles = ["patient", "operator", "admin"];

function Metric({ label, value }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-2xl font-extrabold tracking-tight text-ink">{value}</p>
    </article>
  );
}

function EmptyState({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-sm text-muted">
      {children}
    </p>
  );
}

export function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [roleEdits, setRoleEdits] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      requestServerApi("/admin/analytics"),
      requestServerApi("/admin/users"),
      requestServerApi("/admin/payments"),
    ])
      .then(([analyticsResult, userResult, paymentResult]) => {
        if (!active) return;
        setAnalytics(analyticsResult);
        setUsers(userResult.users);
        setPayments(paymentResult.payments);
        setRoleEdits(
          Object.fromEntries(
            userResult.users.map((user) => [user.id, user.role || "patient"]),
          ),
        );
      })
      .catch((error) => {
        if (active) toast.error(error.message || "Unable to load admin dashboard.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function saveRole(user) {
    const role = roleEdits[user.id];
    if (role === user.role) return;
    setSavingUserId(user.id);
    try {
      const result = await requestServerApi(
        `/admin/users/${encodeURIComponent(user.id)}/role`,
        { method: "PATCH", body: JSON.stringify({ role }) },
      );
      setUsers((current) =>
        current.map((item) => (item.id === user.id ? result.user : item)),
      );
      toast.success(`${user.name || user.email}'s role updated.`);
    } catch (error) {
      setRoleEdits((current) => ({ ...current, [user.id]: user.role }));
      toast.error(error.message || "Unable to update this user's role.");
    } finally {
      setSavingUserId(null);
    }
  }

  return (
    <section className="site-container py-8 sm:py-10">
      <div className="mb-8">
        <p className="eyebrow">CareSync administration</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-ink">
          Admin dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Review doctors, manage user roles, and audit platform activity.
        </p>
      </div>

      <div className="grid gap-10">
        <section aria-labelledby="platform-heading">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="platform-heading">
              Platform overview
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading platform analytics...</EmptyState>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <Metric
                  label="Total revenue"
                  value={`৳${Number(analytics?.totalRevenue ?? 0).toLocaleString()}`}
                />
                <Metric label="Total users" value={analytics?.totalUsers ?? 0} />
                <Metric
                  label="Active appointments"
                  value={analytics?.activeAppointments ?? 0}
                />
              </div>
              <div className="mt-4 rounded-2xl border border-line bg-white p-5">
                <h3 className="font-bold text-ink">Top specialties</h3>
                {analytics?.topSpecialties?.length ? (
                  <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {analytics.topSpecialties.map((specialty) => (
                      <li
                        className="flex items-center justify-between gap-3 rounded-lg bg-lilac/30 px-3 py-2 text-sm"
                        key={specialty.department}
                      >
                        <span className="font-semibold text-ink">
                          {specialty.department}
                        </span>
                        <span className="text-muted">
                          {specialty.appointments} appointments
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    Specialty analytics will appear when appointments are recorded.
                  </p>
                )}
              </div>
            </>
          )}
        </section>

        <section aria-labelledby="doctors-heading">
          <AdminDoctorVerification />
        </section>

        <section aria-labelledby="users-heading">
          <div className="mb-4 flex items-center gap-2">
            <Users aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="users-heading">
              User role management
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading users...</EmptyState>
          ) : users.length ? (
            <div className="overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[42rem] text-left text-sm">
                <thead className="bg-lilac/30 text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3 font-bold">User</th>
                    <th className="px-4 py-3 font-bold">Current role</th>
                    <th className="px-4 py-3 font-bold">Change role</th>
                    <th className="px-4 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr className="border-t border-line" key={user.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-ink">
                          {user.name || "CareSync user"}
                        </p>
                        <p className="mt-1 text-xs text-muted">{user.email}</p>
                      </td>
                      <td className="px-4 py-3 capitalize text-ink">
                        {user.role}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Role for ${user.email}`}
                          className="field-control min-w-32"
                          onChange={(event) =>
                            setRoleEdits((current) => ({
                              ...current,
                              [user.id]: event.target.value,
                            }))
                          }
                          value={roleEdits[user.id] || user.role}
                        >
                          {roles.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          className="button-primary !min-h-9 !px-3 !text-xs disabled:opacity-50"
                          disabled={
                            savingUserId === user.id ||
                            roleEdits[user.id] === user.role
                          }
                          onClick={() => saveRole(user)}
                          type="button"
                        >
                          {savingUserId === user.id ? "Saving..." : "Save role"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState>No users found.</EmptyState>
          )}
        </section>

        <section aria-labelledby="payments-heading">
          <div className="mb-4 flex items-center gap-2">
            <CreditCard aria-hidden="true" className="text-plum" size={20} />
            <h2 className="text-xl font-bold text-ink" id="payments-heading">
              Payment transaction audit
            </h2>
          </div>
          {isLoading ? (
            <EmptyState>Loading payment transactions...</EmptyState>
          ) : payments.length ? (
            <div className="overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[48rem] text-left text-sm">
                <thead className="bg-lilac/30 text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3 font-bold">Provider / transaction</th>
                    <th className="px-4 py-3 font-bold">Booking reference</th>
                    <th className="px-4 py-3 font-bold">Amount</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr className="border-t border-line" key={payment.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-ink">
                          {payment.provider || "Payment"}
                        </p>
                        <p className="mt-1 max-w-64 break-all text-xs text-muted">
                          {payment.transactionId || payment.id}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-ink">
                        <p>{payment.bookingReference || "—"}</p>
                        <p className="mt-1 text-xs text-muted">
                          {payment.appointmentId || ""}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-ink">
                        {payment.currency || "BDT"}{" "}
                        {Number(payment.amount || 0).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 capitalize text-ink">
                        {payment.status || "unknown"}
                        {payment.result && (
                          <p className="mt-1 text-xs capitalize text-muted">
                            {payment.result.replaceAll("_", " ")}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {payment.createdAt
                          ? new Date(payment.createdAt).toLocaleString()
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState>No payment transactions recorded.</EmptyState>
          )}
        </section>
      </div>
    </section>
  );
}
