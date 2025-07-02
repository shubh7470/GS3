import React from "react";

const ClientReviews = () => {
  return (
    <section className="py-16 bg-gray-50 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Client Reviews
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Review 1 */}
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-yellow-400 text-xl mb-2">★★★★★</div>
          <p className="italic text-gray-600 mb-2">"Amazing work!"</p>
          <p className="font-semibold text-gray-800">- Ravi Kumar</p>
        </div>

        {/* Review 2 */}
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-yellow-400 text-xl mb-2">★★★★☆</div>
          <p className="italic text-gray-600 mb-2">"Highly professional team."</p>
          <p className="font-semibold text-gray-800">- Anita Singh</p>
        </div>

        {/* Review 3 */}
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <div className="text-yellow-400 text-xl mb-2">★★★★★</div>
          <p className="italic text-gray-600 mb-2">"Very responsive and helpful."</p>
          <p className="font-semibold text-gray-800">- John Doe</p>
        </div>

      </div>
    </section>
  );
};

export default ClientReviews;
