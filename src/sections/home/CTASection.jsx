import React from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import FadeIn from '../../components/animations/FadeIn'
import EnquiryForm from '../../components/forms/EnquiryForm'
import { INSTITUTE } from '../../utils/constants'

export default function CTASection() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-10 items-center bg-white rounded-4xl shadow-soft border border-slate-100 overflow-hidden">
          {/* Left */}
          <FadeIn className="p-10 lg:p-14">
            <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 inline-block">
              🎓 Limited Seats Available
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-display">
              Start Your Learning Journey Today
            </h2>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Join SAI INSTITUTE — Cuttack's trusted coaching centre for spoken English, academic excellence, and skill development. Get personalised attention from expert faculty.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {['Free demo class for new students', 'Spoken English & academic programs', 'Flexible morning & evening batches', 'Expert faculty with proven results'].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="text-emerald-500 font-bold">✓</span> {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={INSTITUTE.phoneHref} className="inline-flex items-center gap-2 bg-cta-gradient hover:opacity-90 text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-200 shadow-card hover:shadow-glow hover:-translate-y-0.5">
                <Phone size={16} /> Call Now
              </a>
              <a href={INSTITUTE.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">
                WhatsApp Us <ArrowRight size={16} />
              </a>
            </div>
          </FadeIn>

          {/* Right - Form */}
          <FadeIn direction="right" className="bg-cta-gradient p-10 lg:p-14">
            <h3 className="text-xl font-bold text-white mb-2 font-display">Quick Enquiry</h3>
            <p className="text-white/70 text-sm mb-6">We'll call you back within 24 hours</p>
            <EnquiryForm light />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
