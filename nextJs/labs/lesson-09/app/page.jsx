export default async function Home({ searchParams }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0, 100) : "";
  const lessons = ["Routing", "Caching", "Security"];
  const visible = lessons.filter((title) => title.toLowerCase().includes(query.toLowerCase()));
  return <main><h1>Search lessons</h1>
    <form action="/" method="get"><label>Search <input name="q" defaultValue={query} maxLength={100} /></label><button>Find</button></form>
    <ul>{visible.map((title) => <li key={title}>{title}</li>)}</ul>
  </main>;
}
