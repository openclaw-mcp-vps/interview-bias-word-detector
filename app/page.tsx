export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">HR Compliance Tool</span>
        <h1 className="text-4xl font-bold text-white leading-tight">
          Flag Biased Language in Job Interviews — <span className="text-[#58a6ff]">Real-Time</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Transcribes your interview audio live in the browser and instantly alerts you when potentially illegal or biased questions are detected — before they become lawsuits.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-base"
          >
            Start Free Trial — $19/mo
          </a>
        </div>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-[#8b949e] mt-2">
          <li>✓ No audio stored — 100% private</li>
          <li>✓ Works in Chrome &amp; Edge</li>
          <li>✓ Cancel anytime</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="border border-[#30363d] rounded-xl p-8 w-full max-w-sm flex flex-col gap-4 bg-[#161b22]">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$19</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to run bias-free interviews.</p>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            <li>✓ Real-time speech transcription</li>
            <li>✓ 200+ biased question patterns detected</li>
            <li>✓ Live color-coded alerts</li>
            <li>✓ Session history &amp; export</li>
            <li>✓ Unlimited interviews</li>
            <li>✓ Priority email support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 bg-[#58a6ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-center text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">Is my interview audio stored anywhere?</h3>
            <p className="text-sm text-[#8b949e]">No. All transcription happens entirely in your browser using the Web Speech API. Audio never leaves your device, making it fully GDPR and CCPA compliant.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">What kinds of bias does it detect?</h3>
            <p className="text-sm text-[#8b949e]">It flags questions related to age, gender, religion, national origin, marital status, pregnancy, disability, and other protected classes under EEOC guidelines — over 200 patterns in total.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">Which browsers are supported?</h3>
            <p className="text-sm text-[#8b949e]">Chrome and Edge on desktop are fully supported. Firefox and Safari do not yet support the Web Speech API and will show a compatibility notice.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-4">
        &copy; {new Date().getFullYear()} Interview Bias Detector. All rights reserved.
      </footer>
    </main>
  );
}
