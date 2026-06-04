import React from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Building2, CalendarClock, MapPin } from "lucide-react";
import AnimatedSection from "../components/animatedSection";
import { siteConfig } from "../config/site";

const projects = [
  {
    title: "Kentsel Dönüşüm Projesi",
    location: "İstanbul",
    phase: "Yakında",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae risus sed massa luctus placerat. Integer non justo nec arcu pretium tempor.",
  },
  {
    title: "Konut Projesi",
    location: "Güngören / İstanbul",
    phase: "Planlama",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in purus id lorem egestas gravida. Maecenas dignissim velit a sem luctus.",
  },
  {
    title: "Kat Karşılığı Proje",
    location: "İstanbul",
    phase: "Hazırlık",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur accumsan mi non eros luctus, id tristique lorem facilisis.",
  },
  {
    title: "Anahtar Teslim Proje",
    location: "Marmara Bölgesi",
    phase: "Yakında",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis laoreet neque in erat fermentum, nec volutpat nisi eleifend.",
  },
];

const ProjectsPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Projelerimiz | ACB Group & İnşaat</title>
        <meta
          name="description"
          content="ACB Group & İnşaat proje sayfası. Yeni kentsel dönüşüm, konut ve kat karşılığı proje detayları yakında paylaşılacaktır."
        />
        <link rel="canonical" href={`${siteConfig.url}/projects`} />
      </Helmet>

      <AnimatedSection className="text-slate-950">
        <section className="bg-acbBlack px-6 py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-gold">
                ACB Group & İnşaat
              </p>
              <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-tight md:text-7xl">
                Projelerimiz yakında burada.
              </h1>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/72">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proje
              görselleri, konum bilgileri ve teknik detaylar hazırlandığında bu
              sayfa güncellenecektir.
            </p>
          </div>
        </section>

        <section className="bg-[#f6f2e8]/80 px-6 py-16 backdrop-blur-[1px]">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[320px_1fr]">
            <aside className="border-l-4 border-gold bg-white/85 p-6 shadow-xl shadow-slate-900/10">
              <h2 className="text-2xl font-extrabold text-acbBlack">
                Proje Arşivi
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Yeni
                projeler geldikçe bu alan görseller ve detaylarla doldurulacak.
              </p>
              <div className="mt-6 space-y-3 text-sm font-semibold text-slate-600">
                <div className="flex items-center gap-3">
                  <Building2 className="text-gold" size={18} aria-hidden="true" />
                  Kentsel dönüşüm
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-gold" size={18} aria-hidden="true" />
                  İstanbul ve çevresi
                </div>
                <div className="flex items-center gap-3">
                  <CalendarClock className="text-gold" size={18} aria-hidden="true" />
                  Detaylar yakında
                </div>
              </div>
            </aside>

            <div className="grid gap-5">
              {projects.map((project, index) => (
                <article
                  key={project.title}
                  className="group grid gap-6 border border-slate-300 bg-white/92 p-5 shadow-lg shadow-slate-900/8 transition hover:border-gold/70 hover:shadow-xl md:grid-cols-[120px_1fr_44px]"
                >
                  <div className="flex h-24 w-24 items-center justify-center bg-acbBlack text-3xl font-extrabold text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase text-slate-500">
                      <span>{project.location}</span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span>{project.phase}</span>
                    </div>
                    <h2 className="mt-2 text-3xl font-extrabold text-acbBlack">
                      {project.title}
                    </h2>
                    <p className="mt-3 max-w-3xl leading-7 text-slate-700">
                      {project.text}
                    </p>
                  </div>

                  <div className="flex md:justify-end">
                    <span className="flex h-11 w-11 items-center justify-center border border-slate-300 text-acbBlack transition group-hover:border-gold group-hover:bg-gold">
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
};

export default ProjectsPage;
