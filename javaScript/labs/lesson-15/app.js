const url = new URL(location.href);
url.searchParams.set("level", "advanced");
history.replaceState({ level: "advanced" }, "", url);
try {
  localStorage.setItem("study-theme", JSON.stringify({ mode: "dark" }));
  const saved = JSON.parse(localStorage.getItem("study-theme") ?? "null");
  console.log(saved?.mode === "dark" ? "dark" : "light");
} catch (error) {
  console.log("Preference storage unavailable");
}
console.log(new URL(location.href).searchParams.get("level"));
