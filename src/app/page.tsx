import content from "@/content/en.json";

export default function HomePage() {
  return (
    <main>
      <h1>{content.title}</h1>
      <p>{content.description}</p>
    </main>
  );
}
