import { getCloudflareContext } from "@opennextjs/cloudflare";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type D1Result = {
  results?: Array<{ name: string }>;
  success: boolean;
};

type D1Binding = {
  prepare: (query: string) => {
    all: () => Promise<D1Result>;
  };
};

export async function GET() {
  try {
    const { env } = getCloudflareContext();
    const db = (env as unknown as { DB: D1Binding }).DB;

    if (!db) {
      return Response.json(
        { ok: false, error: "D1 binding DB is missing." },
        { status: 503 },
      );
    }

    const result = await db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
      )
      .all();

    return Response.json({
      ok: true,
      database: "orvix-db",
      tables: result.results?.map((table) => table.name) ?? [],
      tableCount: result.results?.length ?? 0,
    });
  } catch (error) {
    console.error("ORVIX D1 health check failed:", error);
    return Response.json(
      { ok: false, error: "Could not connect to the ORVIX database." },
      { status: 500 },
    );
  }
}
