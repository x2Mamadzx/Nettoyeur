import { db } from "../index";
import { submissionsTable, type Submission } from "../schema/submissions";
import { eq, desc } from "drizzle-orm";

export async function getAllSubmissions(): Promise<Submission[]> {
  return db.select().from(submissionsTable).orderBy(desc(submissionsTable.date));
}

export async function insertSubmission(entry: {
  id: string;
  status: string;
  entreprise: string;
  type: string;
  employes: string;
  frequence: string;
  contact: string;
  email: string;
  telephone: string;
  notes: string;
}): Promise<void> {
  await db.insert(submissionsTable).values(entry);
}

export async function updateSubmission(
  id: string,
  updates: Partial<{ status: string; type: string; notes: string }>
): Promise<boolean> {
  const result = await db
    .update(submissionsTable)
    .set(updates)
    .where(eq(submissionsTable.id, id))
    .returning({ id: submissionsTable.id });
  return result.length > 0;
}

export async function deleteSubmission(id: string): Promise<boolean> {
  const result = await db
    .delete(submissionsTable)
    .where(eq(submissionsTable.id, id))
    .returning({ id: submissionsTable.id });
  return result.length > 0;
}
