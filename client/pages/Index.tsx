import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { Github, Linkedin, Mail, Instagram, ExternalLink } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Index() {
  return (
    <div id="top" className="min-h-screen bg-gradient-to-b from-background to-white dark:to-background">
      <Header />

      <main className="pt-24">
        {/* Hero */}
        <section className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center rounded-full border bg-white/70 dark:bg-white/10 px-3 py-1 text-xs text-foreground/70">Machine Learning • Full Stack • Python</span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
                Kapil Saikia
              </h1>
              <p className="mt-4 text-lg text-foreground/70 dark:text-foreground/90 max-w-prose">
                Building intelligent, user‑centric products with modern web and AI. Final‑year B.Tech CSE, passionate about turning ideas into scalable, impactful applications.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-white shadow-sm hover:shadow transition">
                  View Projects
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-foreground hover:bg-foreground/5 transition">
                  Contact Me
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4 text-foreground/70">
                <a aria-label="Email" href="mailto:kapilsaikia63@gmail.com" className="hover:text-foreground"><Mail className="h-5 w-5" /></a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kapil-saikia-855178278?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
                <a aria-label="GitHub" href="https://github.com/Kapil-Saikia" target="_blank" rel="noreferrer" className="hover:text-foreground"><Github className="h-5 w-5" /></a>
                <a aria-label="Instagram" href="https://www.instagram.com/kapilsaikia025?igsh=MW1xbzdqcmpwdTFvMw==" target="_blank" rel="noreferrer" className="hover:text-foreground"><Instagram className="h-5 w-5" /></a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl rounded-full" aria-hidden="true" />
              <div className="relative rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
                <h3 className="text-xl font-semibold">Current Focus</h3>
                <ul className="mt-4 space-y-2 text-foreground/80">
                  <li>• Full‑stack web apps with modern UX</li>
                  <li>• ML systems: recommendation, NLP, regression</li>
                  <li>• Clean, robust, production‑ready code</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="container mt-20">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">About Me</h2>
            <p className="mt-4 text-foreground/80">
              I am Kapil Saikia, a final-year B.Tech student in Computer Science and Engineering, with a strong foundation in Machine Learning, Python development, and full stack web technologies. I am passionate about creating intelligent and user‑centric digital solutions that bridge innovation and usability. I love transforming ideas into scalable, impactful applications and continuously expand my skills with modern tools and technologies.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="container mt-16">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Skills</h2>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {[
                { n: "Python", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
                { n: "JavaScript", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { n: "HTML5", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { n: "CSS3", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { n: "Node.js", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                { n: "Express", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
                { n: "Django", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
                { n: "MongoDB", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                { n: "MySQL", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { n: "NumPy", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
                { n: "Pandas", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
                { n: "Matplotlib", i: "https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg" },
                { n: "Seaborn", i: "https://seaborn.pydata.org/_static/logo-wide-lightbg.svg" },
                { n: "scikit-learn", i: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
                { n: "TensorFlow", i: "https://www.vectorlogo.zone/logos/tensorflow/tensorflow-icon.svg" },
                { n: "Keras", i: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg" },
                { n: "PyTorch", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
                { n: "Java", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
                { n: "C", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
                { n: "Flask", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
                { n: "Git", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                { n: "GitHub", i: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
              ].map((s) => (
                <li key={s.n} className="min-w-0 w-full flex items-center gap-3 rounded-xl border bg-white/60 dark:bg-white/5 p-3">
                  <img src={s.i} alt={s.n} className="h-6 w-6 object-contain" />
                  <span className="min-w-0 truncate text-sm font-medium">{s.n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="container mt-16">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Projects</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                {
                  t: "Audioflow – Web Music Application",
                  d: "A sleek and responsive web music player built for seamless user experience, just like standard media apps.",
                  tech: "HTML, CSS, JavaScript, Node.js, MongoDB, JSON",
                  role: "Full Stack Web Developer",
                  link: "https://github.com/Kapil-Saikia/AudioFlow-Minor-Project",
                },
                {
                  t: "Restaurant Rating Prediction – Machine Learning",
                  d: "Regression model to predict a restaurant’s rating using real-world features and preprocessing techniques.",
                  tech: "Python, Pandas, scikit‑learn, Jupyter",
                  role: "Machine Learning Developer",
                  link: "https://github.com/Kapil-Saikia/Restaurant_Rating_Prediction_Project",
                },
                {
                  t: "Restaurant Recommendation System",
                  d: "Content‑based filtering that recommends restaurants based on cuisine, price range, and preferences.",
                  tech: "Python, Pandas, scikit‑learn, Jupyter",
                  role: "Machine Learning Developer",
                  link: "https://github.com/Kapil-Saikia/Restaurant-Recommendation-System",
                },
                {
                  t: "SkyCast – Weather Application",
                  d: "Responsive weather app using external APIs to show real‑time data: temperature, conditions, humidity, and more.",
                  tech: "HTML, CSS, JavaScript, JSON",
                  role: "Frontend Web Developer",
                  link: "https://github.com/Kapil-Saikia/Weather_App-SkyCast",
                },
                {
                  t: "AI Chatbot – Conversational Web Application",
                  d: "Full‑stack AI chatbot using HuggingFace DialoGPT with Flask backend and SQLite chat history.",
                  tech: "Python, Flask, Transformers, PyTorch, SQLite, HTML, CSS, JS",
                  role: "Full Stack Developer (Python + ML)",
                  link: "https://github.com/Kapil-Saikia/ai_chatbot_project",
                },
                {
                  t: "Secure Authentication System",
                  d: "JWT authentication with bcrypt password hashing, session handling, and admin‑level access control.",
                  tech: "Python, Flask, JWT, bcrypt, PostgreSQL, HTML, CSS, JS",
                  role: "Backend Developer",
                  link: "https://github.com/Kapil-Saikia/secure-auth-system",
                },
              ].map((p) => (
                <article key={p.t} className="rounded-xl border bg-white/60 dark:bg-white/5 p-5 flex flex-col">
                  <h3 className="text-lg font-semibold">{p.t}</h3>
                  <p className="mt-2 text-sm text-foreground/80">{p.d}</p>
                  <p className="mt-2 text-xs text-foreground/60"><span className="font-medium">Tech:</span> {p.tech}</p>
                  <p className="mt-1 text-xs text-foreground/60"><span className="font-medium">Role:</span> {p.role}</p>
                  <div className="mt-4">
                    <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                      View Project <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="container mt-16">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Resume</h2>
            <p className="mt-4 text-foreground/80">I’m exploring new opportunities and challenging roles. You can request my latest resume below.</p>
            <div className="mt-6">
              <a
                href="mailto:kapilsaikia63@gmail.com?subject=Resume%20Request%20-%20Kapil%20Saikia"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-white shadow-sm hover:shadow transition"
              >
                Request Resume
              </a>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="container mt-16">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Achievements</h2>
            <Accordion type="single" collapsible className="mt-4 divide-y">
              <AccordionItem value="ibm-ml">
                <AccordionTrigger>Machine Learning with Python – IBM</AccordionTrigger>
                <AccordionContent>
                  <p>Completed IBM’s ML with Python course: supervised/unsupervised learning and model evaluation.</p>
                  <a className="text-primary hover:underline inline-flex items-center gap-1 mt-2" target="_blank" rel="noreferrer" href="https://www.coursera.org/account/accomplishments/verify/OUJHYVQFCYRY?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse">View Certificate <ExternalLink className="h-4 w-4" /></a>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="web-mongo">
                <AccordionTrigger>Web App Development with JS & MongoDB – Coursera</AccordionTrigger>
                <AccordionContent>
                  <p>Covered full‑stack concepts with JavaScript, Node.js, and MongoDB.</p>
                  <a className="text-primary hover:underline inline-flex items-center gap-1 mt-2" target="_blank" rel="noreferrer" href="https://www.coursera.org/account/accomplishments/verify/CF5YDF9TKFLQ?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse">View Certificate <ExternalLink className="h-4 w-4" /></a>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ibm-sql">
                <AccordionTrigger>Databases & SQL for Data Science With Python – IBM</AccordionTrigger>
                <AccordionContent>
                  <p>Data extraction, joins, and query optimization with SQL for AI and data science.</p>
                  <a className="text-primary hover:underline inline-flex items-center gap-1 mt-2" target="_blank" rel="noreferrer" href="https://www.coursera.org/account/accomplishments/verify/VVE8ZHOEGLHY?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse">View Certificate <ExternalLink className="h-4 w-4" /></a>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="hr-python">
                <AccordionTrigger>Python Certificate – HackerRank</AccordionTrigger>
                <AccordionContent>
                  <p>Certified by HackerRank for Python proficiency.</p>
                  <a className="text-primary hover:underline inline-flex items-center gap-1 mt-2" target="_blank" rel="noreferrer" href="https://www.hackerrank.com/certificates/de52d8acaa1e">View Certificate <ExternalLink className="h-4 w-4" /></a>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Training */}
        <section id="training" className="container mt-16">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Training & Internships</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <article className="rounded-xl border bg-white/60 dark:bg-white/5 p-5">
                <h3 className="font-semibold">Machine Learning Internship</h3>
                <p className="text-sm text-foreground/70"><span className="font-medium">Organization:</span> Cognifyz Technologies</p>
                <p className="text-sm text-foreground/70"><span className="font-medium">Duration:</span> 10 June – 10 July 2025</p>
                <p className="mt-2 text-sm text-foreground/80">One‑month virtual internship focused on ML implementation. Worked on regression and classification tasks, preprocessing, and model evaluation using Python, Pandas, and scikit‑learn.</p>
              </article>
              <article className="rounded-xl border bg-white/60 dark:bg-white/5 p-5">
                <h3 className="font-semibold">Python Developer Internship</h3>
                <p className="text-sm text-foreground/70"><span className="font-medium">Organization:</span> Codec Technologies</p>
                <p className="text-sm text-foreground/70"><span className="font-medium">Duration:</span> 5 July – 5 August 2025</p>
                <p className="mt-2 text-sm text-foreground/80">One‑month virtual internship focused on Python development: scripting, file handling, automation with modules like os, requests, datetime; built utilities following best practices.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container mt-16 mb-20">
          <div className="rounded-2xl border bg-white/70 dark:bg-white/10 backdrop-blur p-8 shadow-sm dark:shadow-none">
            <h2 className="text-2xl font-bold">Contact</h2>
            <div className="mt-4 flex gap-4 text-foreground/70">
              <a aria-label="Email" href="mailto:kapilsaikia63@gmail.com" className="hover:text-foreground"><Mail className="h-5 w-5" /></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kapil-saikia-855178278?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
              <a aria-label="GitHub" href="https://github.com/Kapil-Saikia" target="_blank" rel="noreferrer" className="hover:text-foreground"><Github className="h-5 w-5" /></a>
              <a aria-label="Instagram" href="https://www.instagram.com/kapilsaikia025?igsh=MW1xbzdqcmpwdTFvMw==" target="_blank" rel="noreferrer" className="hover:text-foreground"><Instagram className="h-5 w-5" /></a>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ContactForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = encodeURIComponent(String(data.get("name") || ""));
    const email = encodeURIComponent(String(data.get("email") || ""));
    const message = encodeURIComponent(String(data.get("message") || ""));
    window.location.href = `mailto:kapilsaikia63@gmail.com?subject=Portfolio%20Inquiry%20from%20${name}&body=From:%20${name}%20(%20${email}%20)%0D%0A%0D%0A${message}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-medium">Name</label>
        <input id="name" name="name" required className="h-11 rounded-lg border bg-white/70 dark:bg-white/10 px-3 outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" required className="h-11 rounded-lg border bg-white/70 dark:bg-white/10 px-3 outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div className="md:col-span-2 grid gap-2">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} required className="rounded-lg border bg-white/70 dark:bg-white/10 p-3 outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div className="md:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-white shadow-sm hover:shadow transition">
          Send Message
        </button>
      </div>
    </form>
  );
}
