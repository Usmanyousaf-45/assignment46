export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      {/* Hero Section */}
      <section className="text-center px-6">
        <h1 className="text-6xl font-bold text-blue-700 mb-4">
          Simple Home Page 🏠
        </h1>
        <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
          Welcome to a clean and minimal homepage built with <b>Next.js</b> and{" "}
          <b>Tailwind CSS</b>. It’s fast, responsive, and easy to customize.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/about"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition"
          >
            About
          </a>
          <a
            href="/contact"
            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-800 transition"
          >
            Contact
          </a>
          <a
            href="/products"
            className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-800 transition"
          >
            Products
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-gray-500 text-sm">
        © 2025 Simple Home. All rights reserved.
      </footer>
    </main>
  );
}
