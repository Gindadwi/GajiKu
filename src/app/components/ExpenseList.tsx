"use client";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import {
  Car,
  Receipt,
  Wifi,
  UtensilsCrossed,
  Coffee,
  PiggyBank,
  Ellipsis,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Expense } from "../App";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onReset: () => void;
  loading: boolean;
}

const categoryConfig: Record<
  string,
  { icon: typeof Car; color: string; bgColor: string }
> = {
  Transportasi: {
    icon: Car,
    color: "text-blue-700",
    bgColor: "bg-blue-100",
  },
  Tagihan: {
    icon: Receipt,
    color: "text-purple-700",
    bgColor: "bg-purple-100",
  },
  Kuota: {
    icon: Wifi,
    color: "text-cyan-700",
    bgColor: "bg-cyan-100",
  },
  Makanan: {
    icon: UtensilsCrossed,
    color: "text-orange-700",
    bgColor: "bg-orange-100",
  },
  Minuman: {
    icon: Coffee,
    color: "text-amber-700",
    bgColor: "bg-amber-100",
  },
  Tabungan: {
    icon: PiggyBank,
    color: "text-green-700",
    bgColor: "bg-green-100",
  },
  Lainnya: {
    icon: Ellipsis,
    color: "text-gray-700",
    bgColor: "bg-gray-100",
  },
};

export function ExpenseList({
  expenses,
  onDelete,
  onReset,
  loading,
}: ExpenseListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pengeluaran</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 border rounded-lg"
              >
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Daftar Pengeluaran</CardTitle>
        {expenses.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={onReset}
            className="gap-2"
          >
            <AlertTriangle className="w-4 h-4" />
            Reset Pengeluaran
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-slate-100 w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Receipt className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600">Belum ada pengeluaran</p>
            <p className="text-sm text-slate-400 mt-1">
              Mulai tambahkan pengeluaran Anda
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">
                      Tanggal
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">
                      Nama Pengeluaran
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">
                      Kategori
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">
                      Nominal
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {expenses.map((expense, index) => {
                      const config =
                        categoryConfig[expense.category] ||
                        categoryConfig.Lainnya;
                      const Icon = config.icon;

                      return (
                        <motion.tr
                          key={expense.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b hover:bg-slate-50 transition-colors"
                        >
                          <td className="py-3 px-4 text-sm text-slate-700">
                            {formatDate(expense.date)}
                          </td>
                          <td className="py-3 px-4 text-sm text-slate-900">
                            {expense.name}
                          </td>
                          <td className="py-3 px-4">
                            <Badge
                              variant="secondary"
                              className={`${config.bgColor} ${config.color} hover:${config.bgColor}`}
                            >
                              <Icon className="w-3 h-3 mr-1" />
                              {expense.category}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right text-sm text-slate-900">
                            {formatCurrency(expense.amount)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onDelete(expense.id)}
                              className="hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              <AnimatePresence>
                {expenses.map((expense, index) => {
                  const config =
                    categoryConfig[expense.category] || categoryConfig.Lainnya;
                  const Icon = config.icon;

                  return (
                    <motion.div
                      key={expense.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3">
                          <div className={`${config.bgColor} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${config.color}`} />
                          </div>
                          <div>
                            <p className="text-sm text-slate-900 mb-1">
                              {expense.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {formatDate(expense.date)}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDelete(expense.id)}
                          className="hover:bg-rose-50 hover:text-rose-600 -mt-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className={`${config.bgColor} ${config.color}`}
                        >
                          {expense.category}
                        </Badge>
                        <span className="text-sm text-slate-900">
                          {formatCurrency(expense.amount)}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Total */}
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">
                  Total ({expenses.length} pengeluaran)
                </span>
                <span className="text-lg text-slate-900">
                  {formatCurrency(
                    expenses.reduce((sum, exp) => sum + exp.amount, 0)
                  )}
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
