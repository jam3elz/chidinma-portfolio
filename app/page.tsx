"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-20 py-10 space-y-24">

      {/* HERO */}
      <section className="text-center space-y-6 pt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Chidinma Promise Okonkwo
        </motion.h1>

        <p className="text-lg text-gray-400">
          Data Analyst • Business Intelligence • Machine Learning
        </p>

        <p className="max-w-xl mx-auto text-gray-500">
          Turning raw data into insights that drive real business decisions.
        </p>
      </section>

      {/* ABOUT */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-400 max-w-2xl">
          I am a data analyst based in Lagos, Nigeria, specializing in transforming
          complex datasets into actionable insights using Excel, Power BI, MySQL,
          and Python. I bring real-world experience across healthcare, retail tech,
          and crypto trading.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>
        <ul className="space-y-3 text-gray-400">
          <li>Teesas Education - Customer Success Associate (June 2024 - Dec 2025)</li>
        </ul>
      </section>

      {/* PROJECT */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Project</h2>
        <div className="bg-gray-900 p-6 rounded-xl space-y-4">
          <h3 className="text-xl font-bold">
            Swiftlog Logistics Performance Analysis
          </h3>

          <p className="text-gray-400">
            A data analytics project analyzing logistics performance, delays,
            and revenue trends (2022–2024).
          </p>

          <p className="text-gray-500 text-sm">
            Tools: Power BI • Excel • Python
          </p>

          <ul className="text-gray-400 list-disc ml-5">
            <li>Identified delay patterns affecting operations</li>
            <li>Discovered revenue instability across years</li>
            <li>Analyzed customer behavior and loyalty gaps</li>
            <li>Provided strategic recommendations for growth</li>
          </ul>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>

        <div className="grid md:grid-cols-3 gap-6 text-gray-400">
          <div>
            <h3 className="font-bold">Data Analysis</h3>
            <p>Excel, Power BI, MySQL, Python</p>
          </div>

          <div>
            <h3 className="font-bold">Machine Learning</h3>
            <p>Predictive Analysis, Modeling</p>
          </div>

          <div>
            <h3 className="font-bold">Other</h3>
            <p>Data Cleaning, Visualization</p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Education</h2>

        <p className="text-gray-400">
          Nnamdi Azikiwe University, Awka. — Mass Communication (B.Sc)
        </p>

        <p className="text-gray-400">
          Tech Studio Academy — Diploma in Data Analysis (2026)
        </p>
      </section>

      {/* CONTACT */}
      <section className="text-center space-y-3 pb-20">
        <h2 className="text-2xl font-semibold">Contact</h2>

        <p className="text-gray-400">chxdxokonkwo@gmail.com</p>
        <p className="text-gray-400">+2349073856985</p>
        <p className="text-gray-400">Lagos, Nigeria</p>
      </section>

    </main>
  )
}