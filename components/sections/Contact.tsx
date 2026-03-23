'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <section className="py-20" id="contacto">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <div className="mb-6 inline-flex rounded-full border border-slate-200 bg-white/80 px-5 py-2 text-sm text-slate-500 shadow-sm">
            Contact
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-500">We are here ready to solve your problem</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-10 rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-sm md:grid-cols-[0.9fr_1.4fr] md:p-14"
        >
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-3xl font-semibold text-slate-900">Contact Information</h3>
              <p className="max-w-sm text-lg leading-8 text-slate-500">
                Contact us. Your feedback matters. Let&apos;s build a better future together.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Head Office</h4>
              <p className="text-lg leading-8 text-slate-500">
                5899 Alexys Highway Suite 678, NR,
                <br />
                Nevada, USA
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Phone</h4>
              <p className="text-lg text-slate-500">+1 234 567 890</p>
            </div>

            <div>
              <h4 className="mb-2 text-2xl font-semibold text-slate-900">Email</h4>
              <p className="text-lg text-slate-500">customer@active.com</p>
            </div>
          </div>

          <form className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">First Name</span>
              <input
                type="text"
                placeholder="Jane"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Last Name</span>
              <input
                type="text"
                placeholder="Smith"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Phone Number</span>
              <input
                type="tel"
                placeholder="Phone"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-500">Email</span>
              <input
                type="email"
                placeholder="Email"
                className="h-14 w-full rounded-2xl border border-slate-100 bg-[#f2f0ea] px-5 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-slate-500">Message</span>
              <textarea
                placeholder="Message"
                rows={6}
                className="w-full rounded-[1.5rem] border border-slate-100 bg-[#f2f0ea] px-5 py-4 text-slate-900 outline-none transition focus:border-sky-200 focus:bg-white"
              />
            </label>

            <div className="md:col-span-2">
              <Button
                type="submit"
                className="h-14 w-full rounded-full bg-slate-950 text-lg text-white shadow-[0_18px_40px_rgba(15,23,42,0.18)] hover:bg-slate-800"
              >
                Submit
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
