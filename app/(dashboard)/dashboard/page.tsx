export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-white">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Total Balance</h2>
          <p className="text-2xl font-bold mt-2">$0.00</p>
        </div>
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Total Balance</h2>
          <p className="text-2xl font-bold mt-2">$0.00</p>
        </div>
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Total Balance</h2>
          <p className="text-2xl font-bold mt-2">$0.00</p>
        </div>
        {/* More dashboard widgets */}
      </div>
    </div>
  );
}
