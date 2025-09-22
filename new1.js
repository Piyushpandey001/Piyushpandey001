import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      <header className="bg-blue-600 text-white text-center py-6 shadow-md">
        <h1 className="text-3xl font-bold">Piyush Pandey</h1>
        <p className="text-lg mt-2">Data Analyst | Frontend Developer | Python Developer</p>
      </header>

      <nav className="bg-gray-800 text-white flex justify-center gap-6 py-3">
        <a href="#about" className="hover:underline">About</a>
        <a href="#skills" className="hover:underline">Skills</a>
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#resume" className="hover:underline">Resume</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </nav>

      <main className="max-w-4xl mx-auto p-6">
        <motion.section id="about" className="mb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-bold text-blue-600 mb-2">About Me</h2>
          <p>
            I'm an enthusiastic and quick-learning B.Tech student with hands-on experience in data analysis, frontend web development, and machine learning. I aim to contribute to real-world solutions using my analytical and programming skills. I'm open to opportunities in Data Analysis, Web Development, or Python Development and available for immediate joining.
          </p>
        </motion.section>

        <motion.section id="skills" className="mb-10" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Skills</h2>
          <ul className="list-disc ml-6">
            <li><strong>Data Analysis:</strong> Power BI, Excel, MySQL, Python (Pandas)</li>
            <li><strong>Web Development:</strong> HTML, CSS, JavaScript, Responsive Design</li>
            <li><strong>Frontend Frameworks:</strong> React.js</li>
            <li><strong>Programming:</strong> Python</li>
            <li><strong>Soft Skills:</strong> Quick learner, Team player, Strong communication</li>
          </ul>
        </motion.section>

        <motion.section id="projects" className="mb-10" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Projects</h2>
          <div className="grid gap-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Responsive Portfolio Website</h3>
              <p>Developed a personal portfolio using HTML, CSS, and JavaScript to showcase skills and projects. The website is fully responsive and optimized for all devices.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Food Ordering Website</h3>
              <p>Created a Zomato-style frontend web platform for food ordering with menu browsing, cart functionality, and modern UI using HTML, CSS, and JS.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Stock Price Prediction</h3>
              <p>Built a machine learning model in Python to predict stock prices using historical data. Utilized libraries like scikit-learn and matplotlib for modeling and visualization.</p>
            </div>
          </div>
        </motion.section>

        <motion.section id="resume" className="mb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Resume</h2>
          <a href="#" className="text-blue-500 underline">Download Resume (PDF)</a>
        </motion.section>

        <motion.section id="contact" className="mb-10" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">Contact</h2>
          <form className="bg-white p-6 rounded-lg shadow space-y-4">
            <input type="text" placeholder="Name" className="w-full border border-gray-300 rounded px-4 py-2" required />
            <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded px-4 py-2" required />
            <textarea placeholder="Message" rows="5" className="w-full border border-gray-300 rounded px-4 py-2" required></textarea>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Send Message</button>
          </form>
        </motion.section>
      </main>

      <footer className="text-center bg-gray-800 text-white py-6 mt-12">
        <p>&copy; 2025 Piyush Pandey. All rights reserved.</p>
      </footer>
    </div>
  );
}
