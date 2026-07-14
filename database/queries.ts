import { Moment } from "../types/moment";
import {
    getDatabase,
    initializeDatabase,
} from "./database";

export async function createMoment(
  moment: Omit<Moment, "id">
): Promise<void> {
  await initializeDatabase();

  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO moments
    (title, story, category, imageUri, latitude, longitude, address, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      moment.title,
      moment.story,
      moment.category,
      moment.imageUri,
      moment.latitude,
      moment.longitude,
      moment.address,
      moment.createdAt,
    ]
  );
}

export async function getAllMoments(): Promise<Moment[]> {
  await initializeDatabase();

  const db = await getDatabase();

  return await db.getAllAsync<Moment>(
    `SELECT * FROM moments ORDER BY id DESC`
  );
}

export async function getMomentById(
  id: number
): Promise<Moment | null> {
  await initializeDatabase();

  const db = await getDatabase();

  const result = await db.getFirstAsync<Moment>(
    `SELECT * FROM moments WHERE id = ?`,
    [id]
  );

  return result ?? null;
}

export async function updateMoment(
  moment: Moment
): Promise<void> {
  await initializeDatabase();

  const db = await getDatabase();

  await db.runAsync(
    `UPDATE moments
     SET
       title = ?,
       story = ?,
       category = ?,
       imageUri = ?,
       latitude = ?,
       longitude = ?,
       address = ?,
       createdAt = ?
     WHERE id = ?`,
    [
      moment.title,
      moment.story,
      moment.category,
      moment.imageUri,
      moment.latitude,
      moment.longitude,
      moment.address,
      moment.createdAt,
      moment.id,
    ]
  );
}

export async function deleteMoment(
  id: number
): Promise<void> {
  await initializeDatabase();

  const db = await getDatabase();

  await db.runAsync(
    `DELETE FROM moments WHERE id = ?`,
    [id]
  );
}