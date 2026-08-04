import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase-admin";
import { joinFormSchema } from "@/lib/schemas/join";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = joinFormSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Data tidak valid", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { name, whatsappNumber, email, experienceLevel, message } =
    parsed.data;

  try {
    const db = getAdminFirestore();
    await db.collection("community_leads").add({
      name,
      whatsapp_number: whatsappNumber,
      email: email || null,
      experience_level: experienceLevel,
      message: message || null,
      source: "landing_page",
      created_at: FieldValue.serverTimestamp(),
    });

    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save community lead:", error);
    return Response.json(
      { error: "Gagal menyimpan data, coba lagi nanti." },
      { status: 500 }
    );
  }
}
