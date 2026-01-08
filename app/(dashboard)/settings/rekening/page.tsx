export default function BankAccountsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Bank Accounts</h1>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">Manage Bank Accounts</h3>
            <p className="text-sm text-muted-foreground">
              Add or remove your bank accounts here.
            </p>
          </div>
          <div className="py-4">
             <div className="flex items-center justify-center p-8 border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-700">
                <p className="text-muted-foreground">No bank accounts added yet.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
