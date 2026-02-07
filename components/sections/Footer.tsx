"use client";

import { motion } from "framer-motion";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { GradientHeading } from "@/components/ui/GradientHeading";

export function CallToAction() {
    return (
        <section className="relative py-32 px-4 flex items-center justify-center overflow-hidden">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-4xl mx-auto text-center space-y-8 p-12 rounded-3xl border border-gray-100 bg-white/80 backdrop-blur-2xl shadow-2xl shadow-gray-200/50"
            >
                <GradientHeading size="lg" as="h2">Ready to Build Your <br /> Dream Team?</GradientHeading>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Partner with DSP to transform your workforce strategy. reliability, speed, and excellence guaranteed.
                </p>
                <GlossyButton className="scale-125 mt-4" variant="primary">Let's Build Your Workforce</GlossyButton>
            </motion.div>

        </section>
    );
}

export function Footer() {
    return (
        <footer className="relative border-t border-gray-200 bg-white/80 backdrop-blur-xl pt-16 pb-8 px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-dsp-charcoal">DSP<span className="text-dsp-crimson">.</span></h3>
                    <p className="text-gray-500 max-w-xs">Powering industries with precision manpower and strategic staffing solutions.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <h4 className="font-bold text-dsp-charcoal">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-dsp-crimson transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-dsp-crimson transition-colors">Services</a></li>
                            <li><a href="#" className="hover:text-dsp-crimson transition-colors">Careers</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-dsp-charcoal">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-dsp-crimson transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-dsp-crimson transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-dsp-charcoal">Contact</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>info@dsp-manpower.com</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
                &copy; {new Date().getFullYear()} DSP Solutions. All rights reserved.
            </div>
        </footer>
    );
}
