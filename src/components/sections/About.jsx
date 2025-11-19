import React from 'react';
import RevealOnScroll from '../OnScroll';

const About = () => {
  const frontendSkills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Git & GitHub',
    'Responsive Design',
    'Cross-Browser Compatibility',
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-20 justify-center"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all ">
            <p className="text-gray-300 mb-6">
              I enjoy turning ideas into functional designs using HTML, CSS,
              JavaScript, React, and Tailwind CSS. I balance my journey in tech
              with being a mum and wife, working from home while constantly
              learning and improving my skills. My focus is on building modern,
              accessible interfaces and growing into a professional React
              developer. Every project I take on is an opportunity to learn,
              create, and move closer to my goal of building meaningful digital
              products.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Education </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>B.Sc in Microbiology</strong>-Oduduwa University
                  (2016-2020)
                </li>
                <li>Relevant Coursework: Data Structures,Web development</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Work </h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">
                    Software Engineer at Hamtem (2020 - Present){' '}
                  </h4>
                  <p>Develop and maintain microservice </p>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Intern at kaff (2020 - Present){' '}
                  </h4>
                  <p>Assisted in building Frontend </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default About;
