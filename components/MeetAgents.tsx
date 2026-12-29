import Image from "next/image";

const AGENTS = [
  ["Chiamaka Eze", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"],
  ["Tega Oghenekaro", "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80"],
  ["Adaeze Nwosu", "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=900&q=80"],
  ["Ibrahim Musa", "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=900&q=80"],
] as const;

export default function MeetAgents() {
  return (
    <section id="agents" className="scroll-mt-28 bg-white px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold text-navy sm:text-5xl">Meet the agents.</h2>
        <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {AGENTS.map(([name, src], i) => (
            <figure key={name} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <Image src={src} alt={name} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              </div>
              <figcaption className="mt-4 text-lg font-extrabold text-navy sm:text-xl">{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
