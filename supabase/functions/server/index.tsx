import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-5b2fb21a/health", (c) => {
  return c.json({ status: "ok" });
});

// Save or update salary for a specific month/year
app.post("/make-server-5b2fb21a/salary", async (c) => {
  try {
    const { amount, month, year } = await c.req.json();
    
    if (!amount || !month || !year) {
      return c.json({ error: "Missing required fields: amount, month, year" }, 400);
    }

    const key = `salary_${month}_${year}`;
    const data = { amount, month, year, updatedAt: new Date().toISOString() };
    
    await kv.set(key, data);
    
    console.log(`Salary saved successfully for ${month}/${year}: ${amount}`);
    return c.json({ success: true, data });
  } catch (error) {
    console.error(`Error saving salary: ${error}`);
    return c.json({ error: `Failed to save salary: ${error}` }, 500);
  }
});

// Get salary for a specific month/year
app.get("/make-server-5b2fb21a/salary/:month/:year", async (c) => {
  try {
    const month = c.req.param("month");
    const year = c.req.param("year");
    
    const key = `salary_${month}_${year}`;
    const salary = await kv.get(key);
    
    if (!salary) {
      return c.json({ data: null });
    }
    
    return c.json({ data: salary });
  } catch (error) {
    console.error(`Error getting salary: ${error}`);
    return c.json({ error: `Failed to get salary: ${error}` }, 500);
  }
});

// Save expense
app.post("/make-server-5b2fb21a/expenses", async (c) => {
  try {
    const { name, amount, date, category } = await c.req.json();
    
    if (!name || !amount || !date || !category) {
      return c.json({ error: "Missing required fields: name, amount, date, category" }, 400);
    }

    // Extract month and year from date
    const dateObj = new Date(date);
    const month = dateObj.getMonth() + 1; // 1-12
    const year = dateObj.getFullYear();
    
    // Generate unique ID
    const id = `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const expenseData = {
      id,
      name,
      amount,
      date,
      category,
      month,
      year,
      createdAt: new Date().toISOString()
    };
    
    await kv.set(`expense_${id}`, expenseData);
    
    console.log(`Expense saved successfully: ${name} - ${amount}`);
    return c.json({ success: true, data: expenseData });
  } catch (error) {
    console.error(`Error saving expense: ${error}`);
    return c.json({ error: `Failed to save expense: ${error}` }, 500);
  }
});

// Get all expenses for a specific month/year
app.get("/make-server-5b2fb21a/expenses/:month/:year", async (c) => {
  try {
    const month = parseInt(c.req.param("month"));
    const year = parseInt(c.req.param("year"));
    
    // Get all expenses
    const allExpenses = await kv.getByPrefix("expense_");
    
    // Filter by month and year
    const filteredExpenses = allExpenses.filter((exp: any) => 
      exp.month === month && exp.year === year
    );
    
    // Sort by date (newest first)
    filteredExpenses.sort((a: any, b: any) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    return c.json({ data: filteredExpenses });
  } catch (error) {
    console.error(`Error getting expenses: ${error}`);
    return c.json({ error: `Failed to get expenses: ${error}` }, 500);
  }
});

// Delete single expense
app.delete("/make-server-5b2fb21a/expenses/:id", async (c) => {
  try {
    const id = c.req.param("id");
    
    const key = `expense_${id}`;
    const expense = await kv.get(key);
    
    if (!expense) {
      return c.json({ error: "Expense not found" }, 404);
    }
    
    await kv.del(key);
    
    console.log(`Expense deleted successfully: ${id}`);
    return c.json({ success: true, message: "Expense deleted" });
  } catch (error) {
    console.error(`Error deleting expense: ${error}`);
    return c.json({ error: `Failed to delete expense: ${error}` }, 500);
  }
});

// Reset all expenses for a specific month/year
app.delete("/make-server-5b2fb21a/expenses/reset/:month/:year", async (c) => {
  try {
    const month = parseInt(c.req.param("month"));
    const year = parseInt(c.req.param("year"));
    
    // Get all expenses for the month/year
    const allExpenses = await kv.getByPrefix("expense_");
    const expensesToDelete = allExpenses.filter((exp: any) => 
      exp.month === month && exp.year === year
    );
    
    // Delete all matching expenses
    const deletePromises = expensesToDelete.map((exp: any) => 
      kv.del(`expense_${exp.id}`)
    );
    
    await Promise.all(deletePromises);
    
    console.log(`Reset ${expensesToDelete.length} expenses for ${month}/${year}`);
    return c.json({ 
      success: true, 
      message: `${expensesToDelete.length} expenses deleted`,
      count: expensesToDelete.length
    });
  } catch (error) {
    console.error(`Error resetting expenses: ${error}`);
    return c.json({ error: `Failed to reset expenses: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);