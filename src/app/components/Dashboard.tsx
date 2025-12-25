"use client";
import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Skeleton } from "./ui/skeleton";
import { Wallet, TrendingDown, PiggyBank, Percent } from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  salary: number;
  totalExpenses: number;
  remainingSalary: number;
  expensePercentage: number;
  loading: boolean;
}

export function Dashboard({
  salary,
  totalExpenses,
  remainingSalary,
  expensePercentage,
  loading,
}: DashboardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const cards = [
    {
      title: "Total Gaji",
      value: salary,
      icon: Wallet,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Total Pengeluaran",
      value: totalExpenses,
      icon: TrendingDown,
      color: "text-rose-600",
      bgColor: "bg-rose-100",
    },
    {
      title: "Sisa Gaji",
      value: remainingSalary,
      icon: PiggyBank,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Persentase Pengeluaran",
      value: expensePercentage,
      icon: Percent,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
      isPercentage: true,
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-4 w-32 mb-4" />
              <Skeleton className="h-8 w-40 mb-2" />
              <Skeleton className="h-3 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{card.title}</p>
                    <motion.p
                      className={`text-2xl ${card.color}`}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                    >
                      {card.isPercentage
                        ? `${card.value.toFixed(1)}%`
                        : formatCurrency(card.value)}
                    </motion.p>
                  </div>
                  <div className={`${card.bgColor} p-3 rounded-lg`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar for Expense Percentage */}
      {salary > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-600">
                  Tingkat Pengeluaran
                </span>
                <span className="text-sm font-medium text-slate-900">
                  {expensePercentage.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  className={`h-full rounded-full ${
                    expensePercentage < 50
                      ? "bg-emerald-500"
                      : expensePercentage < 80
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(expensePercentage, 100)}%` }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                />
              </div>
              <div className="mt-2 text-xs text-slate-500">
                {expensePercentage < 50 && "Pengeluaran masih aman 👍"}
                {expensePercentage >= 50 &&
                  expensePercentage < 80 &&
                  "Hati-hati dengan pengeluaran 🤔"}
                {expensePercentage >= 80 &&
                  expensePercentage < 100 &&
                  "Pengeluaran sudah tinggi! ⚠️"}
                {expensePercentage >= 100 && "Pengeluaran melebihi gaji! 🚨"}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
