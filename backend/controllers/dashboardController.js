const supabase = require("../config/db");

exports.getSummary = async (req, res) => {
  try {
    const [projects, workers, materials, expenses] = await Promise.all([
      supabase.from("projects").select("id,status"),
      supabase.from("workers").select("id,status"),
      supabase.from("materials").select("id,quantity,reorder_level"),
      supabase.from("expenses").select("amount")
    ]);

    for (const result of [projects, workers, materials, expenses]) {
      if (result.error) throw result.error;
    }

    const projectRows = projects.data || [];
    const workerRows = workers.data || [];
    const materialRows = materials.data || [];
    const expenseRows = expenses.data || [];

    res.json({
      totalProjects: projectRows.length,
      ongoingProjects: projectRows.filter(row => row.status === "Ongoing").length,
      completedProjects: projectRows.filter(row => row.status === "Completed").length,
      totalWorkers: workerRows.filter(row => row.status === "Active").length,
      lowStock: materialRows.filter(row => Number(row.quantity) <= Number(row.reorder_level)).length,
      totalExpenses: expenseRows.reduce((sum, row) => sum + Number(row.amount || 0), 0)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
