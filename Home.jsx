import React from 'react'
function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold text-blue-900 mb-6">
          Online Learning Management System
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Learn anytime, anywhere. Access courses, quizzes,
          assignments, and track your learning progress through
          one powerful platform.
        </p>

        <button className="mt-8 bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900">
          Explore Courses
        </button>
      </section>

      <section className="grid md:grid-cols-3 gap-8 px-10 pb-16">
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Interactive Courses
          </h2>
          <p>
            Access video lectures, documents and learning resources.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Online Assessments
          </h2>
          <p>
            Take quizzes and assignments with instant evaluation.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Progress Tracking
          </h2>
          <p>
            Monitor learning performance and course completion.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;