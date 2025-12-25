"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Wallet } from "lucide-react";

interface SalaryFormProps {
  currentSalary: number;
  onSave: (amount: number) => void;
  month: number;
  year: number;
}

export function SalaryForm({
  currentSalary,
  onSave,
  month,
  year,
}: SalaryFormProps) {
  const [amount, setAmount] = useState(currentSalary.toString());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      onSave(numAmount);
    }
  };

  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const formatCurrency = (value: string) => {
    const num = parseFloat(value.replace(/\D/g, ""));
    if (isNaN(num)) return "";
    return num.toLocaleString("id-ID");
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    setAmount(rawValue);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Wallet className="w-5 h-5 text-indigo-600" />
          </div>
          Input Gaji Bulanan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="salary-amount">Nominal Gaji (IDR)</Label>
            <Input
              id="salary-amount"
              type="text"
              value={formatCurrency(amount)}
              onChange={handleAmountChange}
              placeholder="0"
              className="text-lg mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Bulan</Label>
              <Input
                type="text"
                value={monthNames[month - 1]}
                disabled
                className="mt-1"
              />
            </div>
            <div>
              <Label>Tahun</Label>
              <Input type="text" value={year} disabled className="mt-1" />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700"
          >
            Simpan Gaji
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
