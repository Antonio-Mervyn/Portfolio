"use client";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const Section = ({ id, title, children }) => (
  <section id={id} className="relative scroll-mt-24 py-16">
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl bg-white/5 p-6 shadow-xl ring-1 ring-white/10 backdrop-blur ${className}`}
  >
    {children}
  </div>
);

const Chip = ({ label }) => (
  <span className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-sm text-white/90">
    {label}
  </span>
);

export default function Page() {
  const img = {
    headshot: "/img/headshot.jpg", // Photo 1
    casual: "/img/casual.jpg", // Photo 2
    projCrime: "/img/proj-crime.jpg",
    projMusic: "/img/proj-music.jpg",
    projLung: "/img/proj-lung.jpg",
  };

  const links = {
    resume: "/resume/Benedict_Antonio-Mervyn-Resume.pdf",
    linkedin: "https://www.linkedin.com/in/antoniomervyn/",
    github: "https://github.com/Antonio-Mervyn",
    email: "mailto:antoniomervyn@gmail.com",
    phone: "tel:+19432389875",
    proj: {
      lung: "https://github.com/Antonio-Mervyn/Lung-Cancer-Detection",
      music:
        "https://github.com/Antonio-Mervyn/Music-Recommendation-System-using-Deep-Learning",
      crime:
        "https://github.com/Antonio-Mervyn/Spatiotemporal-Crime-Pattern-Analysis-Detecting-Modeling-and-Forecasting-Crime-Hotspots",
    },
  };

  const skills = {
    "Programming & Development": [
      "Python",
      "SQL",
      "PySpark",
      "C/C++",
      "JavaScript/TypeScript",
      "HTML/CSS",
      "Bootstrap",
      "React",
      "Angular",
      "Node.js",
      "Django",
      "REST APIs",
      "Git",
      "Tableau",
      "Power BI",
    ],
    "ML & AI": [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "OpenCV",
      "CUDA",
      "TensorRT",
      "Optuna",
      "MLflow",
      "ONNX",
      "NLTK",
      "spaCy",
      "MCP",
      "FFT",
      "Wavelets",
    ],
    "Cloud & DevOps": [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Jenkins",
      "Databricks",
      "Delta Lake",
      "Postman",
    ],
    Databases: ["DynamoDB", "PostgreSQL", "MongoDB", "Cassandra", "Snowflake"],
  };

  // gradient rims for SKILLS (to match Experience vibe)
  const skillGrad = {
    "Programming & Development":
      "bg-[linear-gradient(120deg,rgba(56,189,248,.35),rgba(99,102,241,.35))]",
    "ML & AI":
      "bg-[linear-gradient(120deg,rgba(168,85,247,.35),rgba(56,189,248,.35))]",
    "Cloud & DevOps":
      "bg-[linear-gradient(120deg,rgba(45,212,191,.35),rgba(56,189,248,.35))]",
    Databases:
      "bg-[linear-gradient(120deg,rgba(251,191,36,.35),rgba(244,63,94,.35))]",
  };

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const mailto = `mailto:antoniomervyn@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
    window.location.href = mailto;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white [--glow:#6b5cff]">
      {/* Enhanced background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60rem_60rem_at_15%_-10%,#6b5cff/26%,transparent),radial-gradient(45rem_45rem_at_90%_0%,#14b8a6/18%,transparent),radial-gradient(36rem_36rem_at_50%_120%,#ff6b6b/12%,transparent),conic-gradient(from_210deg_at_10%_10%,#0a0f1f,#0b1224,#101b33,#0a0f1f)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.06)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),transparent_60%)] blur-3xl opacity-40 animate-pulse-soft" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#home" className="text-lg font-semibold">
            Benedict Antonio Mervyn
          </a>
          <ul className="hidden gap-6 text-sm sm:flex">
            {[
              ["About", "home"],
              ["Experience", "experience"],
              ["Skills", "skills"],
              ["Projects", "projects"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-white/80 hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={links.linkedin}
              aria-label="LinkedIn"
              className="p-2 hover:text-teal-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={links.github}
              aria-label="GitHub"
              className="p-2 hover:text-teal-300"
            >
              <Github size={20} />
            </a>
            <a
              href={links.resume}
              className="hidden rounded-xl bg-white/10 px-3 py-2 text-sm font-medium ring-1 ring-white/20 hover:bg-white/15 sm:block"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative py-10 sm:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-2">
          {/* Left: crossfade slider */}
          <div className="relative mx-auto h-[480px] w-[360px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 sm:h-[520px] sm:w-[400px]">
            <img
              src={img.headshot}
              alt="Portrait 1"
              className="absolute inset-0 h-full w-full object-cover opacity-100 animate-fade-swap"
            />
            <img
              src={img.casual}
              alt="Portrait 2"
              className="absolute inset-0 h-full w-full object-cover opacity-0 animate-fade-swap [animation-delay:3.5s]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15" />
          </div>

          {/* Right: About me */}
          <div className="sm:pt-1">
            <h1 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">
              About me
            </h1>
            <div className="space-y-3 text-white/85 text-[15px] leading-relaxed">
              <p>
                Hi, I’m Benedict Antonio Mervyn, a Master’s student in Data
                Science and Analytics at Georgia State University (GPA
                4.0/4.0), passionate about turning complex data into
                intelligent, impactful solutions. With over 3 years of professional experience
                across KCF Technologies, Cognizant, and the Data Mining Lab at GSU, I
                bring a strong background in Data Science, Machine Learning,
                Big Data Analytics and Software Development. My journey has allowed me to design
                scalable pipelines, develop intelligent models, and apply
                data-driven approaches to solve real-world challenges across
                industries.
              </p>
              <p>
                I enjoy building solutions that merge creativity with technical
                rigor, whether it’s powering smarter decision-making, predicting
                outcomes, or driving business value from raw data. My experience
                spans cloud platforms, large-scale analytics, and applied AI,
                and I thrive in dynamic environments where innovation meets
                impact.
              </p>
              <p>
                I’m passionate about leveraging technology to drive real-world
                change, and I thrive on solving complex problems that require
                both analytical depth and innovative thinking. Always eager to
                explore new frontiers, I aim to deliver solutions that not only
                meet business needs but also create lasting impact.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={links.resume}
                className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-400"
              >
                Download Resume
              </a>
              <a
                href="#projects"
                className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
              >
                View Projects
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-white/80 text-[14px]">
              <a
                href={links.email}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail size={16} />
                antoniomervyn@gmail.com
              </a>
              <a
                href={links.phone}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone size={16} />+1 (943) 238-9875
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience">
        <div className="grid gap-6 md:grid-cols-2">
          {/* KCF */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(45,212,191,.35),rgba(99,102,241,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Science Intern · KCF Technologies
                  </h3>
                  <p className="text-sm text-white/60">Jun 2025 – Aug 2025</p>
                </div>
                <span className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-medium text-teal-300 ring-1 ring-teal-400/30">
                  High recall models
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Developed ML and DL models on vibration sensor data for fault type classification in industrial assets, achieving F1 scores above 0.85 on bearing and imbalance fault detection.
                </li>
                <li>
                  Built end-to-end pipelines in Databricks with PySpark, Delta
                  Lake, and MLflow delivering high recall real time fault detection models
                  across industrial fans, pumps, motors and gears.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {["PySpark", "Delta Lake", "MLflow", "Optuna", "XGBoost"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Cognizant — Analyst */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(99,102,241,.35),rgba(168,85,247,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Analyst · Cognizant
                  </h3>
                  <p className="text-sm text-white/60">Jun 2022 – Jul 2024</p>
                </div>
                <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-medium text-violet-300 ring-1 ring-violet-400/30">
                  98% accuracy
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Engineered AWS data pipelines (Glue, Lambda, Step Functions)
                  and developed AI driven advanced multimodal frameworks for healthcare analytics.
                </li>
                <li>
                  Delivered highly accurate cardiovascular risk prediction
                  models (98% accuracy), enabling early disease detection and
                  scalable data-driven solutions.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {[
                  "AWS Glue",
                  "Lambda",
                  "Step Functions",
                  "Snowflake",
                  "DynamoDB",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cognizant — Trainee */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(56,189,248,.35),rgba(16,185,129,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Analyst Trainee · Cognizant
                  </h3>
                  <p className="text-sm text-white/60">Dec 2021 – Jun 2022</p>
                </div>
                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-medium text-sky-300 ring-1 ring-sky-400/30">
                  Faster ETL
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Built Python/SQL ETL workflows for large medical datasets.
                </li>
                <li>
                  Optimized Spark-based data preparation and integrated with
                  Snowflake and MongoDB to deliver ML-ready pipelines.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {["Python", "SQL", "Spark", "Snowflake", "MongoDB"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Sparks */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(251,191,36,.35),rgba(244,63,94,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Data Science & Business Analytics Intern · The Sparks
                    Foundation
                  </h3>
                  <p className="text-sm text-white/60">Jun 2021 – Aug 2021</p>
                </div>
                <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-300 ring-1 ring-amber-400/30">
                  Dashboards
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Designed predictive models and dashboards using Python,
                  Tableau, and Power BI to deliver actionable business insights.
                </li>
                <li>
                  Collaborated with clients to translate needs into ML-driven
                  solutions and led a small team for end to end delivery.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
                {["Python", "Tableau", "Power BI"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* GSU — GRA (kept intact) */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(244,63,94,.35),rgba(99,102,241,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Graduate Research Assistant · Georgia State University
                  </h3>
                  <p className="text-sm text-white/60">Aug 2025 – Present</p>
                </div>
                <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-medium text-rose-300 ring-1 ring-rose-400/30">
                  Space weather monitoring
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Conducting research on solar flare prediction using NASA
                  time-series data with CNNs and Transformer models.
                </li>
                <li>
                  Advancing spatiotemporal forecasting to drive data-driven
                  insights in space weather.
                </li>
              </ul>
            </div>
          </div>

          {/* DSU — split second sentence into its own bullet */}
          <div className="relative group">
            <div className="absolute -inset-px rounded-2xl bg-[linear-gradient(120deg,rgba(16,185,129,.35),rgba(56,189,248,.35))] opacity-40 blur transition duration-300 group-hover:opacity-70" />
            <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">
                    Undergraduate Research Assistant · Dayananda Sagar
                    University
                  </h3>
                  <p className="text-sm text-white/60">Aug 2020 – Jun 2022</p>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                  +11% accuracy
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-white/85">
                <li>
                  Developed a bone age assessment model using depth-wise separable
                  convolution and Swish activation, improving prediction accuracy
                  by 11% on pediatric X-rays.
                </li>
                <li>
                  Co-authored a paper presented at the IEEE International
                  Conference on Smart Electronics and Systems (ICSES 2021).{" "}
                  <a
                    href="https://ieeexplore.ieee.org/document/9633953"
                    target="_blank"
                    className="underline text-teal-300"
                  >
                    View paper
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills">
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="relative group">
              <div
                className={`absolute -inset-px rounded-2xl ${skillGrad[group]} opacity-40 blur transition duration-300 group-hover:opacity-70`}
              />
              <div className="relative rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 group-hover:bg-white/[0.07] group-hover:translate-y-[-2px]">
                <h3 className="mb-3 text-lg font-semibold">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects">
        <div className="grid gap-6 md:grid-cols-3">
          <ProjectCard
            title="Lung Cancer Detection"
            img={img.projLung}
            description={[
              "Modified EfficientNet-based CNN achieving 97.67% accuracy for early lung cancer detection.",
              "Optimized for compactness to enable scalable medical integration.",
              "Supports early diagnosis and better patient outcomes.",
            ]}
            href={links.proj.lung}
          />
          <ProjectCard
            title="Emotion based Music Recommendation System"
            img={img.projMusic}
            description={[
              "Combines facial expression detection with emotion classification.",
              "Generates personalized playlists.",
              "Real-time emotion-to-music mapping for enhanced engagement.",
            ]}
            href={links.proj.music}
          />
          <ProjectCard
            title="Spatiotemporal Crime Hotspot Prediction"
            img={img.projCrime}
            description={[
              "Developed an advanced multimodal framework combining clustering and graph neural networks.",
              "Forecasts crime hotspots dynamically with high resolution.",
              "Enables proactive, data-driven public safety.",
            ]}
            href={links.proj.crime}
          />
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        {/* recruiter-friendly line */}
        <p className="mb-6 text-white/85">
          I’m always excited to take on new projects and challenges, and I’m passionate about applying my skills to drive innovation and build real-world, high-impact solutions. I’d love to connect and explore opportunities to collaborate. Feel free to reach out anytime.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Your message"
                className="w-full rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/15 outline-none placeholder:text-white/60"
              />
              <button className="rounded-xl bg-teal-500 px-4 py-2 font-semibold text-slate-950 hover:bg-teal-400">
                Send
              </button>
            </form>
          </Card>
          <Card>
            <p className="mb-4 text-white/85">Or find me on:</p>
            <div className="flex items-center gap-4">
              <a
                href={links.linkedin}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Linkedin size={18} className="mr-2" />
                LinkedIn
              </a>
              <a
                href={links.github}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Github size={18} className="mr-2" />
                GitHub
              </a>
              <a
                href={links.email}
                className="inline-flex items-center rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"
              >
                <Mail size={18} className="mr-2" />
                Gmail
              </a>
            </div>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-white/70">
          <p>
            © {new Date().getFullYear()} Benedict Antonio Mervyn. All Rights
            Reserved
          </p>
          <div className="flex items-center gap-5">
            <a href={links.email} aria-label="Email" className="hover:text-white">
              <Mail size={18} />
            </a>
            <a href={links.phone} aria-label="Call" className="hover:text-white">
              <Phone size={18} />
            </a>
            <a
              href={links.linkedin}
              aria-label="LinkedIn"
              className="hover:text-white"
            >
              <Linkedin size={18} />
            </a>
            <a href={links.github} aria-label="GitHub" className="hover:text-white">
              <Github size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
