import React from "react";
import AnimatedSection from "./animatedSection";
import { BriefcaseBusiness, Building2, Users } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    title: "Kentsel Dönüşüm",
    text: "Riskli yapılar için güvenli, planlı ve değer üreten dönüşüm süreçleri.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Kat Karşılığı Proje",
    text: "Arsa sahipleri ve kat malikleri için şeffaf proje geliştirme yaklaşımı.",
  },
  {
    icon: Users,
    title: "Anahtar Teslim Uygulama",
    text: "Saha koordinasyonu, malzeme seçimi ve teslim sürecinde düzenli ilerleme.",
  },
];

const ProjectsSection = () => {
  return (
    <AnimatedSection className="bg-white/45 px-6 py-14 backdrop-blur-[1px]">
      <section
        className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-slate-300 bg-white/95 shadow-xl shadow-slate-900/10"
        aria-label="ACB Group & İnşaat hizmet özetleri"
      >
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article key={title} className="flex flex-col items-center p-8 text-center">
              <Icon className="mb-4 text-gold" size={32} aria-hidden="true" />
              <h3 className="text-2xl font-extrabold text-acbBlack">{title}</h3>
              <p className="mt-3 max-w-xs leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </AnimatedSection>
  );
};

export default ProjectsSection;
