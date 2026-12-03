import { pool } from "@/lib/db";

// Keep-alive: Supabase (free) pausa proyectos sin actividad ~1 semana.
// Un cron diario de Vercel toca la DB para mantener el proyecto activo.
export async function GET() {
  try {
    await pool.query("select 1");
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
