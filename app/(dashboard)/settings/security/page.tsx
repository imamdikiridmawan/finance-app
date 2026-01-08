"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function SecurityPage() {
  const [pin, setPin] = useState("");

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Security Settings</h1>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">Bank Account Security</h3>
            <p className="text-sm text-muted-foreground">
              Set a PIN or password to protect your bank account settings.
            </p>
          </div>
          <div className="grid gap-4 py-4 max-w-md">
            <div className="grid gap-2">
              <label htmlFor="pin" className="text-sm font-medium">
                New PIN (6 digits)
              </label>
              <input
                id="pin"
                type="password"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="******"
              />
            </div>

            <Button className="w-full sm:w-auto">
              Save PIN
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
