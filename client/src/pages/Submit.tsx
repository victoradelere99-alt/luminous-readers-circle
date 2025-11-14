import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function Submit() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src={APP_LOGO} alt={APP_TITLE} className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold text-slate-900 hidden sm:inline">{APP_TITLE}</span>
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-slate-700 hover:text-amber-600 font-medium transition">
              Home
            </Link>
            <Link href="/authors" className="text-slate-700 hover:text-amber-600 font-medium transition">
              Authors & Reviews
            </Link>
            <Link href="/submit" className="text-slate-700 hover:text-amber-600 font-medium transition">
              Submit
            </Link>
          </div>
        </nav>
      </header>

      {/* Page Header */}
      <section className="bg-slate-900 text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6 w-fit">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Submit Your Work</h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            We're excited to discover your story. Share your manuscript with our community of passionate readers and reviewers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto w-full px-4 py-16 md:py-24 flex-1">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Information Column */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Why Submit to Us?</h2>
            <div className="space-y-4 mb-8">
              <div className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Honest, Thoughtful Reviews</h3>
                  <p className="text-slate-600">Our community provides genuine, constructive feedback grounded in literary analysis.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Community Exposure</h3>
                  <p className="text-slate-600">Get your work in front of passionate readers who genuinely care about literature.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Respectful Process</h3>
                  <p className="text-slate-600">We treat every submission with the respect and professionalism it deserves.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Diverse Genres Welcome</h3>
                  <p className="text-slate-600">We celebrate all genres and styles that demonstrate literary quality and integrity.</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h3 className="font-bold text-slate-900 mb-3">Submission Guidelines</h3>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>• Original, unpublished works preferred</li>
                <li>• All genres and styles considered</li>
                <li>• Manuscripts of any length welcome</li>
                <li>• Please provide a brief author bio</li>
                <li>• Response time: 2-4 weeks</li>
              </ul>
            </div>
          </div>

          {/* Form Column */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Submit Your Manuscript</h2>
            <p className="text-slate-600 mb-6">
              Fill out the form below to submit your work for consideration. We review all submissions carefully and will be in touch within 2-4 weeks.
            </p>

            {/* Embedded JotForm */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <iframe
                id="JotFormIFrame-253167811428560"
                title="Luminous Readers Circle Submission Form"
                onLoad={() => {
                  const el = document.getElementById("JotFormIFrame-253167811428560");
                  const src = el?.getAttribute("src");
                  const iframeParent = el?.parentElement;
                  if (window.location.href === window.parent.location.href) {
                    iframeParent?.classList.add("show-non-iframe-message");
                  }
                }}
                src="https://form.jotform.com/253167811428560"
                style={{
                  minWidth: "100%",
                  height: "700px",
                  border: "none",
                  borderRadius: "0.5rem",
                }}
                scrolling="no"
              ></iframe>
              <script
                type="text/javascript"
                dangerouslySetInnerHTML={{
                  __html: `
                    var ifr = document.getElementById("JotFormIFrame-253066056735560");
                    if(window.location.href === window.parent.location.href){
                      var iframeParent = ifr.parentElement;
                      iframeParent.style.minHeight = "700px";
                      iframeParent.style.height = "auto";
                    }
                    window.handleIFrameMessage = function(e) {
                      if (typeof e.data === 'object') { return; }
                      var args = e.data.split(":");
                      if (args.length > 2) { iframe = document.getElementById("JotFormIFrame-" + args[(args.length - 1)]); } else { iframe = document.getElementById("JotFormIFrame-253167811428560"); }
                      if (!iframe) { return; }
                      switch (args[0]) {
                        case "scrollIntoView":
                          iframe.scrollIntoView();
                          break;
                        case "setHeight":
                          iframe.style.height = args[1] + "px";
                          break;
                        case "collapseErrorPage":
                          if (iframe.clientHeight > window.innerHeight) {
                            iframe.scrollIntoView();
                          }
                          break;
                        case "reloadPage":
                          window.location.reload();
                          break;
                        case "loadScript":
                          if( !window.isPermitted(e.origin, ['jotform.com', 'jotform.pro']) ) { break; }
                          var src = args[1];
                          if (args.length > 3) {
                              src = args[1] + ':' + args[2];
                          }
                          var script = document.createElement('script');
                          script.src = src;
                          script.type = 'text/javascript';
                          document.body.appendChild(script);
                          break;
                        case "exitFullscreen":
                          window.exitFullscreen();
                          break;
                      }
                      var isJotForm = (e.origin.indexOf("jotform") > -1) ? true : false;
                      if (isJotForm && "contentWindow" in iframe) { iframe.contentWindow.postMessage(JSON.stringify({"type":"callback","callbackID":args[2]}), "*"); }
                    };
                    window.isPermitted = function(origin, whitelisted_domains) {
                      if (!origin) return false;
                      var url = new URL(origin);
                      return whitelisted_domains.some(function(domain) {
                        return url.hostname.endsWith(domain);
                      });
                    };
                    if (window.addEventListener) {
                      window.addEventListener("message", window.handleIFrameMessage, false);
                    } else if (window.attachEvent) {
                      window.attachEvent("onmessage", window.handleIFrameMessage);
                    }
                  `,
                }}
              />
            </div>

            <p className="text-sm text-slate-500 mt-6 text-center">
              Questions? Reach out to us at{" "}
              <a href="mailto:luminousreaderscircle@gmail.com" className="text-amber-600 hover:text-amber-700 font-semibold">
                luminousreaderscircle@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">
            <strong>Contact Us:</strong>{" "}
            <a href="mailto:luminousreaderscircle@gmail.com" className="text-amber-400 hover:text-amber-300 transition">
              luminousreaderscircle@gmail.com
            </a>
          </p>
          <p className="text-sm text-slate-400">
            © 2025 Luminous Readers Circle. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
