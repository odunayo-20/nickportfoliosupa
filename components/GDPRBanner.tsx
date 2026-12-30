'use client';

import { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import { useGDPR } from '@/context/GDPRContext';
import { X, Shield, Settings, Check } from 'lucide-react';
import Link from 'next/link';
import { useScrollLock } from '@/components/motion/SmoothScroll';

type Preferences = { necessary: boolean; analytics: boolean; marketing: boolean };

/** Mounted each time it opens, so the switches start from the saved choice. */
function PreferenceModal({ saved, onClose, onSave, onAcceptAll }: {
    saved: Preferences | null;
    onClose: () => void;
    onSave: (preferences: Preferences) => void;
    onAcceptAll: () => void;
}) {
    const [preferences, setPreferences] = useState<Preferences>(
        saved ?? { necessary: true, analytics: false, marketing: false }
    );

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <div role="dialog" aria-modal="true" aria-label="Cookie preferences" data-lenis-prevent className="fixed inset-0 z-[120] flex items-center justify-center p-6">
            <m.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <m.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-surface rounded-3xl w-full max-w-lg max-h-[90dvh] overflow-y-auto shadow-2xl"
            >
                <div className="p-8 border-b border-line flex justify-between items-center">
                    <h3 className="text-xl font-bold text-ink flex items-center gap-2">
                        <Settings className="w-5 h-5 text-brand-orange" /> Cookie Preferences
                    </h3>
                    <button onClick={onClose} autoFocus aria-label="Close cookie preferences" className="p-2 hover:bg-surface-2 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="p-8 space-y-6">
                    {/* Necessary */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <h4 className="font-bold text-ink mb-1">Strictly Necessary Cookies</h4>
                            <p className="text-sm text-ink-muted">Essential for the website to function properly. Cannot be disabled.</p>
                        </div>
                        <div className="w-12 h-6 bg-brand-green/20 rounded-full flex items-center justify-end px-1 opacity-50 cursor-not-allowed">
                            <div className="w-4 h-4 bg-brand-green rounded-full shadow-sm" />
                        </div>
                    </div>

                    {/* Analytics */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <h4 className="font-bold text-ink mb-1">Analytics Cookies</h4>
                            <p className="text-sm text-ink-muted">Allow us to count visits and traffic sources so we can measure and improve performance.</p>
                        </div>
                        <button 
                            type="button"
                            role="switch"
                            aria-checked={preferences.analytics}
                            aria-label="Analytics cookies"
                            onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                            className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 px-1 ${preferences.analytics ? 'bg-brand-green justify-end' : 'bg-surface-2 justify-start'}`}
                        >
                            <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                        </button>
                    </div>

                    {/* Marketing */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <h4 className="font-bold text-ink mb-1">Marketing Cookies</h4>
                            <p className="text-sm text-ink-muted">Used to track visitors across websites to display relevant and engaging ads.</p>
                        </div>
                        <button 
                            type="button"
                            role="switch"
                            aria-checked={preferences.marketing}
                            aria-label="Marketing cookies"
                            onClick={() => setPreferences(prev => ({ ...prev, marketing: !prev.marketing }))}
                            className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 px-1 ${preferences.marketing ? 'bg-brand-green justify-end' : 'bg-surface-2 justify-start'}`}
                        >
                            <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                        </button>
                    </div>
                </div>

                <div className="p-8 bg-surface-alt flex flex-col md:flex-row gap-4">
                    <button 
                        onClick={() => onSave(preferences)}
                        className="flex-1 py-3 bg-ink text-surface font-bold rounded-xl hover:bg-brand-orange hover:text-brand-dark transition-all"
                    >
                        Save My Preferences
                    </button>
                    <button 
                        onClick={onAcceptAll}
                        className="flex-1 py-3 bg-brand-orange text-brand-dark font-bold rounded-xl hover:bg-brand-dark hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Accept All
                    </button>
                </div>
            </m.div>
        </div>
    );
}

const GDPRBanner = () => {
    const { 
        consent, 
        acceptAll, 
        declineAll, 
        savePreferences,
        isPreferenceModalOpen,
        setPreferenceModalOpen
    } = useGDPR();
    useScrollLock(isPreferenceModalOpen);

    return (
        <>
            {/* Banner: only until a choice is saved. The modal below stays available from the footer. */}
            {!consent && <AnimatePresence>
                {!isPreferenceModalOpen && (
                    <m.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        role="region"
                        aria-label="Cookie consent"
                        className="fixed bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 z-50 md:max-w-2xl md:left-auto mb-[env(safe-area-inset-bottom)]"
                    >
                        {/* Phones: compact bar (one short line + one row of buttons). sm+: full card. */}
                        <div className="bg-brand-dark border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl">
                            <div className="flex items-start gap-4">
                                <div className="hidden sm:flex w-10 h-10 rounded-full bg-brand-orange/20 items-center justify-center shrink-0">
                                    <Shield className="w-5 h-5 text-brand-orange" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="hidden sm:block text-white font-bold mb-2">We value your privacy</h3>
                                    <p className="text-gray-400 text-[13px] sm:text-sm leading-snug sm:leading-relaxed mb-3 sm:mb-6">
                                        <span className="sm:hidden">This site uses cookies to measure traffic and improve your experience. </span>
                                        <span className="hidden sm:inline">We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies. </span>
                                        <Link href="/privacy" className="text-brand-orange hover:underline">Read more</Link>
                                    </p>
                                    <div className="flex items-center gap-2 sm:gap-3 sm:flex-wrap">
                                        <button 
                                            onClick={acceptAll}
                                            className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-brand-orange text-brand-dark font-bold text-sm rounded-full hover:bg-brand-light transition-colors"
                                        >
                                            Accept<span className="hidden sm:inline"> All</span>
                                        </button>
                                        <button 
                                            onClick={declineAll}
                                            className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-white/10 text-white font-bold text-sm rounded-full hover:bg-white/20 transition-colors"
                                        >
                                            Reject<span className="hidden sm:inline"> All</span>
                                        </button>
                                        <button 
                                            onClick={() => setPreferenceModalOpen(true)}
                                            aria-label="Customize cookie preferences"
                                            className="shrink-0 w-9 h-9 sm:w-auto sm:h-auto justify-center sm:px-4 sm:py-2 rounded-full bg-white/5 sm:bg-transparent text-gray-400 font-medium text-sm hover:text-white transition-colors flex items-center gap-2"
                                        >
                                            <Settings className="w-4 h-4" /> <span className="hidden sm:inline">Customize</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </m.div>
                )}
            </AnimatePresence>}

            <AnimatePresence>
                {isPreferenceModalOpen && (
                    <PreferenceModal
                        key="preferences"
                        saved={consent}
                        onClose={() => setPreferenceModalOpen(false)}
                        onSave={savePreferences}
                        onAcceptAll={acceptAll}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default GDPRBanner;
