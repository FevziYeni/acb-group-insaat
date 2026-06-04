import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import AnimatedSection from "./animatedSection";

const projectPlaceholders = [
  {
    code: "01",
    title: "Kentsel Dönüşüm Projesi",
    location: "İstanbul",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at arcu posuere gravida.",
  },
  {
    code: "02",
    title: "Konut Projesi",
    location: "Planlama Aşaması",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed nibh non justo luctus facilisis.",
  },
  {
    code: "03",
    title: "Kat Karşılığı Proje",
    location: "Yakında",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pretium augue vel massa viverra.",
  },
];

const ProjectCardsSection = () => {
  const navigate = useNavigate();

  return (
    <AnimatedSection className="bg-[#0b0b0b] px-6 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-bold uppercase text-gold">Projeler</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
            Yeni projeler için alan hazırlanıyor.
          </h1>
          <p className="mt-5 max-w-xl leading-8 text-white/70">
            Proje görselleri ve detayları netleştiğinde bu alan güncellenecek.
            Şimdilik sayfa yapısı, yeni marka diliyle uyumlu olacak şekilde
            hazırlandı.
          </p>
          <button
            onClick={() => navigate("/projects")}
            aria-label="ACB Group & İnşaat projeler sayfasına git"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-4 font-semibold text-black transition hover:bg-white sm:w-auto"
          >
            Projeler Sayfası
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-4">
          {projectPlaceholders.map((project) => (
            <article
              key={project.code}
              className="grid gap-5 border border-white/12 bg-white/[0.04] p-5 transition hover:border-gold/60 hover:bg-white/[0.07] sm:grid-cols-[88px_1fr]"
            >
              <div className="flex h-20 w-20 items-center justify-center border border-gold/45 text-2xl font-extrabold text-gold">
                {project.code}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Building2 className="text-gold" size={20} aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase text-white/50">
                    {project.location}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold">{project.title}</h2>
                <p className="mt-3 leading-7 text-white/68">{project.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ProjectCardsSection;
