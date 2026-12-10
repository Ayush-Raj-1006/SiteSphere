const supabase = require("../config/db");
const TABLE = "schedules";
const FIELDS = ['project_id', 'task', 'assigned_to', 'start_date', 'due_date', 'status'];

exports.getAll = async (req, res) => {
  const { data, error } = await supabase.from(TABLE).select("*").order("id", { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data || []);
};

exports.create = async (req, res) => {
  const payload = {};
  for (const field of FIELDS) payload[field] = req.body[field] === "" ? null : (req.body[field] ?? null);
  const { data, error } = await supabase.from(TABLE).insert(payload).select().single();
  if (error) return res.status(400).json({ message: error.message });
  res.status(201).json(data);
};

exports.update = async (req, res) => {
  const payload = {};
  for (const field of FIELDS) payload[field] = req.body[field] === "" ? null : (req.body[field] ?? null);
  const { data, error } = await supabase.from(TABLE).update(payload).eq("id", req.params.id).select().single();
  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

exports.remove = async (req, res) => {
  const { error, count } = await supabase.from(TABLE).delete({ count: "exact" }).eq("id", req.params.id);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: "Record deleted successfully", count });
};
