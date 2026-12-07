import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle, School } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Education() {
  const { education } = personalInfo;

  return (
    <section id="education" className="py-16 sm:py-20 bg-neutral-50/50 border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-900"></span>
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Education
          </h2>
          <p className="mt-3 text-neutral-600 text-base sm:text-lg">
            Formal training in Computer Science fundamentals, software engineering, and analytical thinking.
          </p>
        </div>

        {/* Education Timeline Card */}
        <div className="space-y-4">
          <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left: Icon & Institution Badge */}
              <div className="lg:col-span-4 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center shadow-xs">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {education.status}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      SGPA: {education.sgpa}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight leading-snug">
                    {education.institution}
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs text-neutral-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Expected Graduation: <strong className="text-neutral-900 font-semibold">{education.expectedGraduation}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{education.location}</span>
                  </div>
                </div>
              </div>

              {/* Right: Degree & Core Curriculum Focus */}
              <div className="lg:col-span-8 lg:border-l lg:border-neutral-100 lg:pl-8 space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-neutral-900">
                    {education.degree} — {education.branch}
                  </h4>
                  <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                    Building deep competencies in algorithmic problem solving, software development, and modern web application engineering.
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    Academic Focus & Key Highlights
                  </h5>
                  <ul className="space-y-2.5">
                    {education.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Coursework Tags */}
                <div className="pt-2">
                  <h5 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2.5">
                    Core Subject Areas
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Data Structures & Algorithms',
                      'Object-Oriented Programming (C++)',
                      'Web Technologies',
                    ].map((subject) => (
                      <span
                        key={subject}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-neutral-100/80 text-neutral-800 border border-neutral-200"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Secondary Education Card */}
          {education.secondaryEducation && (
            <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-neutral-100 text-neutral-800 border border-neutral-200 shrink-0">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">
                    {education.secondaryEducation.institution}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    {education.secondaryEducation.board}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {education.secondaryEducation.results.map((result) => (
                  <span
                    key={result.level}
                    className="inline-flex self-start sm:self-auto text-xs font-medium text-neutral-700 px-3 py-1 bg-neutral-100 rounded-lg border border-neutral-200"
                  >
                    {result.level}: {result.percentage}
                  </span>
                ))}
                <span className="inline-flex self-start sm:self-auto text-xs font-medium text-neutral-700 px-3 py-1 bg-neutral-100 rounded-lg border border-neutral-200">
                  {education.secondaryEducation.year}
                </span>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
