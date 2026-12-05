import Image from "next/image";
export default function Home() {
  return <main><h1>Study library</h1>
    <Image src="/course-cover.png" width={640} height={360} alt="An overview of the course learning path" style={{ maxWidth: "100%", height: "auto" }} />
  </main>;
}
