import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { SalaryForm } from "./components/SalaryForm";
import { ExpenseForm } from "./components/ExpenseForm";
import { Dashboard } from "./components/Dashboard";
import { ExpenseList } from "./components/ExpenseList";
import { ResetModal } from "./components/ResetModal";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

export interface Salary {
  amount: number;
  month: number;
  year: number;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  date: string;
  category: string;
  month: number;
  year: number;
}

export default function App() {
  const [salary, setSalary] = useState<Salary | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  // Get current month and year
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1; // 1-12
  const currentYear = currentDate.getFullYear();

  const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-5b2fb21a`;

  // Fetch salary and expenses
  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch salary
      const salaryRes = await fetch(
        `${API_URL}/salary/${currentMonth}/${currentYear}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );
      const salaryData = await salaryRes.json();
      setSalary(salaryData.data);

      // Fetch expenses
      const expensesRes = await fetch(
        `${API_URL}/expenses/${currentMonth}/${currentYear}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );
      const expensesData = await expensesRes.json();
      setExpenses(expensesData.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Gagal memuat data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Save salary
  const handleSaveSalary = async (amount: number) => {
    try {
      const response = await fetch(`${API_URL}/salary`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          amount,
          month: currentMonth,
          year: currentYear,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSalary(data.data);
        toast.success("Gaji berhasil disimpan!");
      } else {
        toast.error("Gagal menyimpan gaji");
      }
    } catch (error) {
      console.error("Error saving salary:", error);
      toast.error("Gagal menyimpan gaji");
    }
  };

  // Save expense
  const handleSaveExpense = async (
    name: string,
    amount: number,
    date: string,
    category: string
  ) => {
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          name,
          amount,
          date,
          category,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setExpenses((prev) => [data.data, ...prev]);
        toast.success("Pengeluaran berhasil disimpan!");
      } else {
        toast.error("Gagal menyimpan pengeluaran");
      }
    } catch (error) {
      console.error("Error saving expense:", error);
      toast.error("Gagal menyimpan pengeluaran");
    }
  };

  // Delete expense
  const handleDeleteExpense = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setExpenses((prev) => prev.filter((exp) => exp.id !== id));
        toast.success("Pengeluaran berhasil dihapus!");
      } else {
        toast.error("Gagal menghapus pengeluaran");
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
      toast.error("Gagal menghapus pengeluaran");
    }
  };

  // Reset all expenses
  const handleResetExpenses = async () => {
    try {
      const response = await fetch(
        `${API_URL}/expenses/reset/${currentMonth}/${currentYear}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setExpenses([]);
        toast.success(`${data.count} pengeluaran berhasil direset!`);
      } else {
        toast.error("Gagal mereset pengeluaran");
      }
    } catch (error) {
      console.error("Error resetting expenses:", error);
      toast.error("Gagal mereset pengeluaran");
    } finally {
      setIsResetModalOpen(false);
    }
  };

  // Calculate totals
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingSalary = (salary?.amount || 0) - totalExpenses;
  const expensePercentage =
    salary?.amount ? (totalExpenses / salary.amount) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-emerald-50">
      <Toaster position="top-right" richColors />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-indigo-900 mb-2">
            Manajemen Gaji & Pengeluaran
          </h1>
          <p className="text-slate-600">
            Kelola keuangan bulanan Anda dengan mudah
          </p>
        </header>

        {/* Dashboard */}
        <Dashboard
          salary={salary?.amount || 0}
          totalExpenses={totalExpenses}
          remainingSalary={remainingSalary}
          expensePercentage={expensePercentage}
          loading={loading}
        />

        {/* Forms Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SalaryForm
            currentSalary={salary?.amount || 0}
            onSave={handleSaveSalary}
            month={currentMonth}
            year={currentYear}
          />
          <ExpenseForm onSave={handleSaveExpense} />
        </div>

        {/* Expense List */}
        <ExpenseList
          expenses={expenses}
          onDelete={handleDeleteExpense}
          onReset={() => setIsResetModalOpen(true)}
          loading={loading}
        />
      </div>

      {/* Reset Modal */}
      <ResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleResetExpenses}
        expenseCount={expenses.length}
      />
    </div>
  );
}
