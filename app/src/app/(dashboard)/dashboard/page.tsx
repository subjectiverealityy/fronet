export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-sm text-foreground/60 mt-1">
          Here&apos;s what&apos;s happening with your account.
        </p>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Users", value: "0" },
          { label: "Active Sessions", value: "0" },
          { label: "Revenue", value: "$0" },
        ].map((stat) => (
          <div key={stat.label} className="border rounded-lg px-5 py-4 flex flex-col gap-1">
            <span className="text-sm text-foreground/60">{stat.label}</span>
            <span className="text-2xl font-bold">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}