const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 2000);
try {
  const response = await fetch("http://127.0.0.1:3000/lessons", { signal: controller.signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const lessons = await response.json();
  if (!Array.isArray(lessons)) throw new Error("Unexpected response shape");
  console.log(lessons.length);
} catch (error) {
  console.error(error.name === "AbortError" ? "Request cancelled" : error.message);
} finally {
  clearTimeout(timer);
}
