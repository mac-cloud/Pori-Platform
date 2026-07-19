export function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="micro-label text-brand-earth">About Pori</p>
      <h1 className="mt-4 font-serif text-4xl italic text-ink md:text-5xl">
        A field journal, not a booking site.
      </h1>
      <div className="mt-8 space-y-5 text-stone-600">
        <p>
          Pori ("wilderness" in Swahili) is a community-written guide to Kenya's hidden travel
          gems — the waterfalls, escarpments, caves, and forests across all 47 counties that
          don't make the postcards.
        </p>
        <p>
          Every place on Pori was submitted by someone who went looking, wrote down what they
          found, and shared it so the next traveller doesn't have to guess. An admin reviews
          each submission before it goes live, so what you find here has been vetted by people,
          not an algorithm.
        </p>
        <p className="font-serif text-xl italic text-brand-green">Safari njema — happy travels.</p>
      </div>
    </div>
  );
}
