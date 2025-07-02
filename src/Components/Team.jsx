import React from "react";

const OurTeam = () => {
  return (
    <section id="team" className="py-16 px-6 md:px-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Team</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

        {/* Team Member 1 */}
        <div className="bg-white p-6 rounded-lg shadow">
          <img
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Avtar Yadav"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="text-lg font-semibold text-gray-800">Avtar Yadav</h3>
          <p className="text-sm text-gray-600">Frontend Developer</p>
        </div>

        {/* Team Member 2 */}
        <div className="bg-white p-6 rounded-lg shadow">
          <img
            src="https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?q=80&w=744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Anjali Mehra"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="text-lg font-semibold text-gray-800">Anjali Mehra</h3>
          <p className="text-sm text-gray-600">UI/UX Designer</p>
        </div>

        {/* Team Member 3 */}
        <div className="bg-white p-6 rounded-lg shadow">
          <img
            src="https://images.unsplash.com/photo-1559893088-c0787ebfc084?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Rahul Verma"
            className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
          />
          <h3 className="text-lg font-semibold text-gray-800">Rahul Verma</h3>
          <p className="text-sm text-gray-600">Backend Developer</p>
        </div>

      </div>
    </section>
  );
};

export default OurTeam;
