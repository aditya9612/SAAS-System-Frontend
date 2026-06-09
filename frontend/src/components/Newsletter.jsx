function Newsletter() {
  return (
    <section className="bg-blue-600 text-white py-16">
      <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Subscribe Newsletter
        </h2>

        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <input
            type="email"
            placeholder="Enter Your Email"
            className="flex-1 p-3 rounded-lg text-black"
          />

          <button className="bg-orange-500 px-6 py-3 rounded-lg">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;