import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in backend/.env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Pluning Flow API",
    endpoints: {
      health: "GET /api/health",
      services: "GET /api/services",
      bookings: "GET /api/bookings",
      createBooking: "POST /api/bookings",
    },
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/services", async (req, res) => {
  const { data, error } = await supabase.from("services").select("*");
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

app.get("/api/bookings", async (req, res) => {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

app.post("/api/bookings", async (req, res) => {
  const { name, email, phone, address, notes, time, date, serviceSlug } = req.body;

  if (!name || !email || !phone || !address || !time || !date || !serviceSlug) {
    return res.status(400).json({ error: "Missing required booking fields" });
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert([
      {
        name,
        email,
        phone,
        address,
        notes,
        time,
        date,
        service_slug: serviceSlug,
      },
    ])
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data);
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
