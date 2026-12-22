import testimonials from "@/data/testimonials.json";

export default function TestimonialVideos() {
  return (
    <section aria-labelledby="testimonial-videos" className="bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="testimonial-videos" className="text-3xl font-black tracking-tight text-[#0B2545] sm:text-4xl lg:text-5xl">
          Client <span className="text-blue-600">Testimonials</span>
        </h2>
        <p className="mt-3 mb-8 text-slate-600">
          Watch short, silent videos of our clients’ written reviews.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {["sushant-rai", "deepak-sharma", "akhilesh-shah"].map((slug) => {
            const review = testimonials.find(({ author }) => author.toLowerCase().replace(/ /g, "-") === slug);
            if (!review) return null;
            return (
              <figure key={slug} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                <video
                  aria-label={`Written review by ${review.author}`}
                  className="aspect-video w-full bg-[#0B2545]"
                  controls
                  playsInline
                  preload="none"
                  poster={`/testimonials/${slug}.jpg`}
                  src={`/testimonials/${slug}.mp4`}
                />
                <figcaption className="px-5 py-4">
                  <details>
                    <summary className="cursor-pointer font-bold text-[#0B2545] marker:text-blue-600">
                      {review.author}
                      <span className="ml-3 text-sm font-medium text-blue-600">Read review</span>
                    </summary>
                    <blockquote className="mt-3 leading-relaxed text-slate-600">{review.text}</blockquote>
                  </details>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
