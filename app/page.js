import RoleLoginDropdown from "@/components/role_choice"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              E
            </div>
            <div>
              <h1 className="text-lg font-semibold">EduCoach Pro</h1>
              <p className="text-xs text-gray-500">Excellence in Education</p>
            </div>
          </div>
          <nav className="flex items-center space-x-6">
            <Link href="/admission" className="text-sm text-gray-600 hover:text-gray-900">
              Admission
            </Link>
            {/* <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">
              Login
            </Link> */}
            <RoleLoginDropdown/>
            <Link
              href="/admission"
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition"
            >
              Apply Now
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="mb-4 inline-block border rounded-full px-3 py-1 text-sm text-gray-600">
            ● Trusted by 1000+ students
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Transform Your Academic Journey
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our comprehensive coaching program with personalized attention, expert faculty, and proven methods.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/admission"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Start Your Application →
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100 transition"
            >
              Student Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Why Choose EduCoach Pro?</h3>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            We provide educational support with modern teaching methods and personalized attention.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Expert Faculty",
                desc: "Learn from experienced teachers with proven track records."
              },
              {
                title: "Small Class Sizes",
                desc: "Maximum 25-30 students per class for individual attention."
              },
              {
                title: "Flexible Schedule",
                desc: "Morning, afternoon, or evening batches to fit your routine."
              },
              {
                title: "Regular Assessments",
                desc: "Track progress with frequent tests and feedback."
              },
              {
                title: "Digital Platform",
                desc: "Access materials, results, and announcements online."
              },
              {
                title: "Proven Results",
                desc: "High success rate in board exams and competitions."
              }
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-lg shadow hover:shadow-md transition"
              >
                <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white text-center px-4">
        <h3 className="text-3xl font-bold mb-4">Ready to Excel in Your Studies?</h3>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Join thousands of successful students who have achieved their academic goals with our proven teaching methods.
        </p>
        <Link
          href="/admission"
          className="px-6 py-3 bg-white text-blue-600 rounded-md font-medium hover:bg-gray-100 transition"
        >
          Apply for Admission Today →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 border-t py-12 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                E
              </div>
              <span className="font-semibold">EduCoach Pro</span>
            </div>
            <p className="text-gray-600">
              Empowering students to achieve academic excellence through quality education and coaching.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/admission" className="hover:text-gray-900">Admission</Link></li>
              <li><Link href="/login" className="hover:text-gray-900">Student Login</Link></li>
              <li><Link href="/login" className="hover:text-gray-900">Teacher Login</Link></li>
              <li><Link href="/courses" className="hover:text-gray-900">Courses</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <p className="text-sm text-gray-600">Phone: +880 1234-567890</p>
            <p className="text-sm text-gray-600">Email: info@educoachpro.com</p>
            <p className="text-sm text-gray-600">Dhaka, Bangladesh</p>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-8">
          © 2025 EduCoach Pro. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
