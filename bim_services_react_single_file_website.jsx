// BIM Services — Single-file React component (src/App.jsx)
// Dependencies: React, Tailwind CSS, framer-motion, lucide-react, @/components from shadcn/ui (optional)
// Instructions: Paste into a Vite React project with Tailwind configured. Replace assets and endpoints as needed.

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function App() {
  const services = [
    { title: 'Revit Modeling', desc: 'Accurate 3D BIM models with LOD management.' },
    { title: 'Clash Detection', desc: 'Automated clash reports and coordination.' },
    { title: 'Quantity Takeoff', desc: 'BIM-driven BOQs and material schedules.' },
    { title: 'BIM Coordination', desc: 'Federation models & multidisciplinary coordination.' },
  ]

  const portfolio = [
    { id: 1, title: 'Mid-rise Office Tower', img: '', summary: 'Revit LOD 350 model + clash coordination' },
    { id: 2, title: 'Hospital Renovation', img: '', summary: 'MEP coordination and FM handover models' },
    { id: 3, title: 'Industrial Warehouse', img: '', summary: 'Quantity takeoffs and site logistics' },
  ]

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    const payload = {
      name: fd.get('name'),
      email: fd.get('email'),
      message: fd.get('message'),
      service: fd.get('service'),
    }

    // Placeholder: replace with your API endpoint (Netlify, Vercel, or mail service)
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(r => {
        if (!r.ok) throw new Error('Network error')
        alert('Thanks! We received your request.')
        e.target.reset()
      })
      .catch(err => alert('Submit failed — replace /api/contact with your endpoint.'))
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Atlas BIM Solutions</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#portfolio" className="hover:underline">Portfolio</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h2 initial={{ x:-20, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }} className="text-4xl font-extrabold mb-4">
              BIM services that shorten schedules and reduce risk
            </motion.h2>
            <p className="text-gray-600 mb-6">From Revit modeling to full multidisciplinary coordination — we deliver federated BIM models, clash-free handovers, and construction-grade takeoffs.</p>
            <div className="flex gap-4">
              <a href="#contact" className="px-4 py-2 bg-sky-600 text-white rounded shadow">Request a Quote</a>
              <a href="#portfolio" className="px-4 py-2 border rounded">View Projects</a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded shadow">
                <h4 className="text-sm font-medium">Typical savings</h4>
                <p className="text-2xl font-bold">12–20%<span className="text-xs font-normal"> on rework & RFIs</span></p>
              </div>
              <div className="p-4 bg-white rounded shadow">
                <h4 className="text-sm font-medium">Turnaround</h4>
                <p className="text-2xl font-bold">48–72h<span className="text-xs font-normal"> for modeling sprints</span></p>
              </div>
            </div>
          </div>

          {/* 3D model viewer placeholder */}
          <div className="bg-white rounded shadow p-4 flex items-center justify-center h-64">
            {/* Replace with <model-viewer> or custom viewer connected to your GLTF/IFC */}
            <div className="text-center text-gray-500">
              <div className="mb-2">Interactive BIM viewer placeholder</div>
              <div className="text-xs">(Use model-viewer, xBIM, IFC.js or Forge Viewer to embed)</div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mt-16">
          <h3 className="text-2xl font-semibold mb-6">Our services</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(s => (
              <div key={s.title} className="bg-white p-6 rounded shadow">
                <h4 className="font-semibold mb-2">{s.title}</h4>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="mt-16">
          <h3 className="text-2xl font-semibold mb-6">Selected projects</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map(p => (
              <article key={p.id} className="bg-white rounded shadow overflow-hidden">
                <div className="h-40 bg-gradient-to-r from-slate-200 to-slate-100 flex items-center justify-center">Image/Render</div>
                <div className="p-4">
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-sm text-gray-600">{p.summary}</p>
                  <div className="mt-3">
                    <a className="text-sky-600 text-sm" href="#">View Case Study →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-16 grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-4">Get in touch</h3>
            <p className="text-sm text-gray-600 mb-4">Tell us about your project and we’ll propose the best BIM workflow.</p>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2"><Phone size={16}/> +1 (555) 123-4567</div>
              <div className="flex items-center gap-2"><Mail size={16}/> hello@atlasbim.example</div>
              <div className="flex items-center gap-2"><MapPin size={16}/> Tucson, AZ</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow" aria-label="Contact form">
            <div className="grid sm:grid-cols-2 gap-3">
              <input required name="name" placeholder="Your name" className="p-2 border rounded" />
              <input required name="email" type="email" placeholder="Email" className="p-2 border rounded" />
            </div>
            <select name="service" className="mt-3 p-2 border rounded w-full">
              <option>Revit Modeling</option>
              <option>Clash Detection</option>
              <option>Quantity Takeoff</option>
              <option>BIM Coordination</option>
            </select>
            <textarea required name="message" placeholder="Project summary" className="mt-3 p-2 border rounded w-full" rows={4} />
            <div className="mt-4 flex justify-end">
              <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded">Send</button>
            </div>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 text-sm text-gray-500">
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            <div>© {new Date().getFullYear()} Atlas BIM Solutions</div>
            <div className="mt-2 md:mt-0">Built with React & Tailwind • Replace copy & images</div>
          </div>
        </footer>
      </main>
    </div>
  )
}

/*
Notes & next steps (inside file as comments):
1) Tailwind setup: https://tailwindcss.com/docs/guides/vite
2) To embed 3D models in-browser: consider model-viewer (web component), IFC.js, or Autodesk Forge.
3) Replace /api/contact with your serverless function or form service (Formspree, Netlify forms, Vercel functions).
4) For SEO and multi-page routing, integrate with React Router or export pages from a framework (Next.js).
5) If you want a WordPress or Webflow export instead, tell me and I'll produce that.
*/
