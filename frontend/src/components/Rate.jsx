function Reviews() {
  return (
    <section className="bg-gray-100 py-16">
      <h2 className="text-3xl font-bold text-center mb-10">
        Customer Reviews
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p>Excellent Quality Products!</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p>Fast Delivery Service.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p>Best Online Shopping Experience.</p>
        </div>
      </div>
    </section>
  );
}

export default Reviews;