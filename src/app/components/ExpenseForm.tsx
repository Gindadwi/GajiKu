"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { TrendingDown } from "lucide-react";

interface ExpenseFormProps {
  onSave: (
    name: string,
    amount: number,
    date: string,
    category: string
  ) => void;
}

export function ExpenseForm({ onSave }: ExpenseFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [category, setCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !amount || !date || !category) {
      return;
    }

    const numAmount = parseFloat(amount.replace(/\D/g, ""));
    if (numAmount > 0) {
      onSave(name, numAmount, date, category);
      // Reset form
      setName("");
      setAmount("");
      setDate(new Date().toISOString().split("T")[0]);
      setCategory("");
    }
  };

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
          <div className="bg-rose-100 p-2 rounded-lg">
            <TrendingDown className="w-5 h-5 text-rose-600" />
          </div>
          Input Pengeluaran
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="expense-name">Nama Pengeluaran</Label>
            <Input
              id="expense-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bensin motor"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="expense-amount">Nominal (IDR)</Label>
            <Input
              id="expense-amount"
              type="text"
              value={formatCurrency(amount)}
              onChange={handleAmountChange}
              placeholder="0"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="expense-date">Tanggal</Label>
            <Input
              id="expense-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="expense-category">Kategori</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Transportasi">Transportasi</SelectItem>
                <SelectItem value="Tagihan">Tagihan</SelectItem>
                <SelectItem value="Kuota">Kuota</SelectItem>
                <SelectItem value="Makanan">Makanan</SelectItem>
                <SelectItem value="Minuman">Minuman</SelectItem>
                <SelectItem value="Tabungan">Tabungan</SelectItem>
                <SelectItem value="Lainnya">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700"
          >
            Simpan Pengeluaran
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
