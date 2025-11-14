import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Link } from "wouter";
import { BookOpen, Star, Users } from "lucide-react";

export default function Home() {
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

      {/* Hero Section */}
      <section className="flex-1 max-w-6xl mx-auto w-full px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Luminous Readers Circle
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A community dedicated to celebrating exceptional literature and the voices that create it. We believe in the power of honest, thoughtful book reviews and the integrity of literary discourse.
            </p>
            <div className="flex gap-4">
              <Link href="/authors">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg">
                  Explore Featured Authors
                </Button>
              </Link>
              <Link href="/submit">
                <Button variant="outline" className="px-8 py-6 text-lg border-amber-600 text-amber-600 hover:bg-amber-50">
                  Submit Your Work
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <img src={APP_LOGO} alt={APP_TITLE} className="max-w-sm w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-900 text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Integrity & Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-lg">
              <BookOpen className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Honest Reviews</h3>
              <p className="text-slate-300 leading-relaxed">
                We provide thoughtful, unbiased critiques that celebrate literary merit while offering constructive feedback. Our reviews are grounded in genuine reading experiences and deep literary analysis.
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-lg">
              <Users className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Community Respect</h3>
              <p className="text-slate-300 leading-relaxed">
                We foster a welcoming environment for readers, authors, and literary enthusiasts. Every voice is valued, and we maintain respectful discourse in all our interactions.
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-lg">
              <Star className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Quality Standards</h3>
              <p className="text-slate-300 leading-relaxed">
                We celebrate diverse voices and genres while maintaining high standards for literary quality. Our featured authors represent the best in contemporary and classic literature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Ready to Share Your Work?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We're always looking for exceptional manuscripts and stories to feature. If you believe your work aligns with our values of quality and integrity, we'd love to hear from you.
          </p>
          <Link href="/submit">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-6 text-lg">
              Fill Our Submission Form
            </Button>
          </Link>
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
