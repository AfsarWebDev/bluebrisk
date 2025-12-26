const NewsletterBox = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
  }

  return (
    <section className="text-center max-w-2xl mx-auto px-4 py-6">
      <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800">Join BlueBrisk & Get 20% Off</h3>

      <p className="text-gray-500 mt-3 text-sm sm:text-base"> Be the first to discover new arrivals, exclusive offers, and style updates for men, women, and kids.</p>

      <form onSubmit={handleSubmit}
        className="mt-6 grid grid-cols-[1fr_auto] border rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-black/20 transition">
        <input type="email" required
          placeholder="Enter your email address"
          className="px-5 py-3 outline-none text-sm bg-transparent"/>
        <button type="submit" className="bg-black text-white px-6 sm:px-10 text-xs sm:text-sm font-medium hover:opacity-90 transition">
          SUBSCRIBE
        </button>
      </form>
    </section>
  )
}

export default NewsletterBox