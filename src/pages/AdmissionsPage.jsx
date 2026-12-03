import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Award, Calendar, FileText, HelpCircle, ArrowRight, ExternalLink } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import FloatingMathBg from '../components/FloatingMathBg';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function AdmissionsPage() {
  const { siteInfo } = useSiteSettings();
  const content = siteInfo.pageContent.admissions;

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-slate-50 font-poppins min-h-screen overflow-hidden relative">
      <FloatingMathBg />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal animation="fade-down" duration={500}>
          <div className="flex items-center space-x-2 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-brand-blue transition">Bosh sahifa</Link>
            <span>/</span>
            <span className="text-brand-blue font-bold">Qabul tartibi</span>
          </div>
        </ScrollReveal>

        {/* Hero banner */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="bg-gradient-to-r from-brand-navy via-brand-blue to-blue-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-12">
            <div className="inline-block bg-brand-sky text-brand-navy px-3.5 py-1 rounded-full text-xs font-black uppercase mb-4 shadow-sm">
              {content.academicYear}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
              {content.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              {content.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={content.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-sky hover:bg-sky-400 active:scale-95 text-brand-navy font-bold px-7 py-3.5 rounded-2xl text-xs transition shadow-lg flex items-center space-x-2 select-none"
              >
                <span>{content.portalLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Steps */}
        <div className="mb-14">
          <ScrollReveal animation="fade-down" duration={600}>
            <h2 className="text-2xl font-bold text-brand-navy mb-8 text-center">
              {content.stepsTitle}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.steps.map((st, i) => (
              <ScrollReveal
                key={i}
                animation="fade-up"
                delay={i * 100}
                className="h-full"
              >
                <div
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 relative group h-full flex flex-col justify-between hover:-translate-y-1.5"
                >
                  <div>
                    <div className="text-4xl font-black text-blue-100 group-hover:text-brand-sky transition">
                      {st.num}
                    </div>
                    <h3 className="text-base font-bold text-brand-navy mt-2">
                      {st.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Exam Subjects & Required Docs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Exam Subjects */}
          <ScrollReveal animation="fade-right" duration={700}>
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-5 h-full">
              <h3 className="text-xl font-bold text-brand-navy flex items-center space-x-2">
                <Award className="w-5 h-5 text-brand-blue" />
                <span>{content.examTitle}</span>
              </h3>

              <div className="space-y-3 text-xs text-slate-700">
                {content.examSubjects.map((subject, index) => (
                  <div key={index} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div>
                      <div className="font-bold text-slate-900 text-sm">{subject.name}</div>
                      <div className="text-slate-500">{subject.desc}</div>
                  </div>
                    <span className="font-bold text-brand-blue bg-blue-100 px-3 py-1.5 rounded-xl">{subject.questionCount}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Required Documents */}
          <ScrollReveal animation="fade-left" duration={700} delay={100}>
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-5 h-full">
              <h3 className="text-xl font-bold text-brand-navy flex items-center space-x-2">
                <FileText className="w-5 h-5 text-brand-blue" />
                <span>{content.documentsTitle}</span>
              </h3>

              <div className="space-y-3">
                {content.documents.map((d, dIdx) => (
                  <div key={dIdx} className="flex items-start space-x-3 p-3.5 rounded-2xl bg-slate-50 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-xs text-slate-500 italic">
                {content.documentsNote}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Contact CTA */}
        <ScrollReveal animation="fade-up" duration={600}>
          <div className="bg-brand-light border border-blue-200 rounded-3xl p-8 text-center">
            <h3 className="text-xl font-bold text-brand-navy mb-2">
              {content.contactTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-xl mx-auto">
              {content.contactDescription}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`tel:${content.contactPhone}`} className="bg-brand-blue text-white px-6 py-3 rounded-2xl text-xs font-bold transition hover:bg-blue-800 active:scale-95 shadow">
                {content.contactPhoneLabel}
              </a>
              <Link to="/kontaktlar" className="bg-white text-brand-navy border border-slate-200 px-6 py-3 rounded-2xl text-xs font-bold transition hover:bg-slate-50 active:scale-95 shadow-sm">
                {content.contactLinkLabel}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
