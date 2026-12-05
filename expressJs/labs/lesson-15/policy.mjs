export function mayEdit(user, lesson) {
  if (!user || !lesson) return false;
  return user.role === "admin" || lesson.ownerId === user.id;
}
