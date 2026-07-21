import { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Compose mailto link
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    const subj = encodeURIComponent(form.subject || 'Vintana Agency Inquiry');
    window.location.href = `mailto:agencyvintana@gmail.com?subject=${subj}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 relative" style={{ background: 'var(--black-2)' }}>
      {/* BG image */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Get in Touch</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Contact <span>Vintana Agency</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Whether you are a player seeking professional opportunities, a club looking for talent,
            or an investor interested in partnership — we would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-8 border border-yellow-500/20" style={{ background: 'var(--black-3)' }}>
              <h3 className="font-serif text-xl text-white mb-6">Contact Information</h3>

              <div className="space-y-5">
                <a
                  href="mailto:agencyvintana@gmail.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-yellow-500 transition-colors">
                    <Mail size={16} className="text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-white/30 text-xs tracking-widest uppercase mb-1">Email</div>
                    <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors">
                      agencyvintana@gmail.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+34674825126"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-yellow-500 transition-colors">
                    <Phone size={16} className="text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-white/30 text-xs tracking-widest uppercase mb-1">Phone</div>
                    <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors">
                      +34 674 82 51 26
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-yellow-500/30 flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-white/30 text-xs tracking-widest uppercase mb-1">Address</div>
                    <div className="text-white/80 text-sm">
                      Avenida Reyes Católicos 27, 3A<br />
                      Alcalá de Henares, Spain
                    </div>
                  </div>
                </div>

                <a
                  href="https://linkedin.com/in/severin-kakou-yao"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 border border-yellow-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-yellow-500 transition-colors">
                    <Linkedin size={16} className="text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-white/30 text-xs tracking-widest uppercase mb-1">LinkedIn</div>
                    <div className="text-white/80 text-sm group-hover:text-yellow-400 transition-colors">
                      Severin Kakou Yao
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Who should contact us */}
            <div className="p-8 border border-yellow-500/15" style={{ background: 'var(--black-3)' }}>
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wider">Who Should Contact Us?</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Football Players', desc: 'Looking for trials, clubs or career guidance' },
                  { label: 'Professional Clubs', desc: 'Seeking talented players to recruit' },
                  { label: 'Scouts & Agents', desc: 'Interested in a network collaboration' },
                  { label: 'Investors', desc: 'Property & sports investment opportunities' },
                ].map(({ label, desc }) => (
                  <li key={label} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-yellow-500 mt-2 flex-shrink-0" />
                    <div>
                      <span className="text-white/70 text-xs font-semibold">{label}</span>
                      <span className="text-white/35 text-xs font-light"> — {desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="p-8 border border-yellow-500/20" style={{ background: 'var(--black-3)' }}>
              <h3 className="font-serif text-xl text-white mb-6">Send Us a Message</h3>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <CheckCircle size={48} className="text-yellow-500" />
                  <p className="text-white/70 text-sm font-light">Your email client has been opened. Thank you!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white border border-yellow-500/20 focus:border-yellow-500/60 outline-none transition-colors"
                        style={{ background: 'var(--black-4)' }}
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white border border-yellow-500/20 focus:border-yellow-500/60 outline-none transition-colors"
                        style={{ background: 'var(--black-4)' }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 text-sm text-white border border-yellow-500/20 focus:border-yellow-500/60 outline-none transition-colors"
                      style={{ background: 'var(--black-4)' }}
                      placeholder="e.g. Player Trial Inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-white/40 text-xs tracking-widest uppercase mb-2">Message</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 text-sm text-white border border-yellow-500/20 focus:border-yellow-500/60 outline-none transition-colors resize-none"
                      style={{ background: 'var(--black-4)' }}
                      placeholder="Tell us about your situation, your level, your goals..."
                    />
                  </div>

                  <button type="submit" className="gold-btn flex items-center gap-3">
                    <Send size={14} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
