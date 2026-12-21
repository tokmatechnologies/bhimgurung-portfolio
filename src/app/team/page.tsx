import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../footer";
import Header from "../header";
import { getInitials, teamMembers } from "../team-data";

export const metadata: Metadata = {
  title: "Team | Bhim Gurung",
  description:
    "Meet the GBMIC team across management, finance, investment, real estate, and community work.",
};

const container = "mx-auto w-full max-w-portfolio px-5 md:px-6";

export default function TeamPage() {
  return (
    <>
      <Header solid />
      <main className="bg-white pt-[101px] text-portfolio-muted md:pt-[105px]">
        <section className="relative isolate overflow-hidden bg-portfolio-showcase text-white">
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <Image
              src="/reference-gurung-hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_20%] opacity-40"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,12,.92),rgba(8,10,12,.6))]" />
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-portfolio-accent" />
          </div>

          <div className={`${container} py-12 lg:py-20`}>
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-3 text-sm text-white/60">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <span aria-hidden="true" className="h-px w-6 bg-white/30" />
              <span className="text-white">Team</span>
            </nav>

            <p className="inline-flex items-center gap-3 text-sm font-medium tracking-[.14em] text-portfolio-accent-soft uppercase">
              <span className="h-px w-8 bg-portfolio-accent" aria-hidden="true" />
              Our team
            </p>
            <h1 className="mt-3 max-w-4xl text-5xl leading-[1.02] font-medium tracking-portfolio-display md:text-7xl">
              A hands-on team across <em className="font-medium text-portfolio-accent-soft">management, investment &amp; community</em>.
            </h1>

            <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <p className="max-w-[56ch] text-[17px] leading-relaxed text-white/75">
                Bringing operational, financial, and community experience to every
                client relationship.
              </p>
              <div className="flex items-end gap-3">
                <span className="text-6xl leading-none font-medium tracking-tight text-white">{teamMembers.length}</span>
                <span className="pb-1 text-xs font-medium tracking-[.12em] text-white/60 uppercase">Team<br />members</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className={container}>
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {teamMembers.map((member) => (
                <li key={`${member.name}-${member.role}`} className="flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden border border-portfolio-line bg-portfolio-paper">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name}, ${member.role}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        quality={90}
                        className="object-cover object-top"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 grid place-items-center bg-linear-to-br from-portfolio-accent to-portfolio-ink text-6xl font-medium text-white/85"
                        role="img"
                        aria-label={`${member.name}, ${member.role}`}
                      >
                        {getInitials(member.name)}
                      </div>
                    )}
                  </div>
                  <h2 className="mt-5 text-xl font-medium tracking-tight text-portfolio-ink">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-[12.5px] font-medium tracking-[.04em] text-portfolio-accent uppercase">
                    {member.role}
                  </p>
                  {member.bio && (
                    <p className="mt-3 text-[15px] leading-relaxed">{member.bio}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
