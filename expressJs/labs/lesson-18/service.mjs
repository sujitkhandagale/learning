export async function completePair(pool, firstId, secondId) {
  if (![firstId, secondId].every((id) => Number.isSafeInteger(id) && id > 0) || firstId === secondId) {
    throw new TypeError("Supply two distinct positive ids");
  }
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute("SELECT id FROM lessons WHERE id IN (?, ?) FOR UPDATE", [firstId, secondId]);
    if (rows.length !== 2) throw new Error("Lesson not found");
    await connection.execute("UPDATE lessons SET done = TRUE WHERE id IN (?, ?)", [firstId, secondId]);
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
