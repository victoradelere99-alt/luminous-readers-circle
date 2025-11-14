import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Link } from "wouter";
import { Star, ArrowLeft } from "lucide-react";

interface AuthorTestimonial {
  id: number;
  name: string;
  bookTitle: string;
  rating: number;
  review: string;
  genre: string;
}

const authors: AuthorTestimonial[] = [
  {
    id: 1,
    name: "Elena Hartwell",
    bookTitle: "The Whispered Pages",
    rating: 5,
    review: "Working with Luminous Readers Circle was transformative for my debut novel. Their thoughtful critique and genuine enthusiasm for the story helped me refine my craft. The community's integrity truly shines through in every interaction.",
    genre: "Literary Fiction",
  },
  {
    id: 2,
    name: "Marcus Chen",
    bookTitle: "Echoes of Tomorrow",
    rating: 5,
    review: "I was impressed by the depth of analysis in their reviews. They didn't just praise the work—they engaged with the themes, challenged ideas respectfully, and provided constructive feedback that elevated the entire manuscript.",
    genre: "Science Fiction",
  },
  {
    id: 3,
    name: "Sophia Rodriguez",
    bookTitle: "Beneath the Cypress Trees",
    rating: 5,
    review: "The Luminous Readers Circle community is exactly what independent authors need. Professional, fair, and genuinely passionate about literature. Being featured here opened doors I didn't expect.",
    genre: "Historical Fiction",
  },
  {
    id: 4,
    name: "James Mitchell",
    bookTitle: "The Last Station",
    rating: 5,
    review: "Their reviews are meticulous and fair. They celebrate what works while offering honest critique. I appreciated the respect shown to the craft of writing and the thoughtfulness of their analysis.",
    genre: "Mystery/Thriller",
  },
  {
    id: 5,
    name: "Amara Okonkwo",
    bookTitle: "Songs of the Savanna",
    rating: 5,
    review: "As a debut author, I was nervous about reviews. But the Luminous Readers Circle approached my work with genuine curiosity and respect. Their platform helped my book reach readers who truly connected with the story.",
    genre: "Contemporary Fiction",
  },
  {
    id: 6,
    name: "David Ashford",
    bookTitle: "The Cartographer's Daughter",
    rating: 5,
    review: "What sets this community apart is their commitment to integrity. They don't just review—they celebrate literature as an art form. Being featured here was a validation of the work I poured into my novel.",
    genre: "Adventure/Romance",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function Authors() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Featured Authors & Reviews</h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Discover the exceptional voices we've had the privilege to feature. Read what our community thinks about their work.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {authors.map((author) => (
            <div key={author.id} className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="mb-4">
                <StarRating rating={author.rating} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{author.bookTitle}</h3>
              <p className="text-sm text-amber-600 font-semibold mb-4">{author.genre}</p>
              <p className="text-slate-600 mb-6 leading-relaxed italic">"{author.review}"</p>
              <div className="pt-4 border-t border-slate-200">
                <p className="text-slate-900 font-semibold">— {author.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Your Story Could Be Next
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We're actively seeking exceptional manuscripts from authors who share our commitment to quality and integrity. Submit your work today and join our community of celebrated voices.
          </p>
          <Link href="/submit">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-6 text-lg">
              Submit Your Work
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
