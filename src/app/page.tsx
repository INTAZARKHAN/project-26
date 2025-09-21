export default function HomePage() {
  return (
    <section className="text-center space-y-8">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Welcome to the <span className="text-blue-600">Digital Odyssey</span> of{" "}
        <span className="text-gray-900">Intazar Khan</span>
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        🚀 Engineering sophisticated solutions with unwavering precision,
        sculpting innovations that dismantle mediocrity and herald transformative
        revolutions.
      </p>

      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Corporate vision"
          className="w-96 h-auto rounded-2xl shadow-2xl border-4 border-blue-300 hover:scale-105 transition-transform duration-300"
        />
      </div>

      <p className="text-md text-gray-600 italic">
        ✨ Empowering enterprises with visionary blueprints & indomitable
        digital fortresses.
      </p>
    </section>
  );
}
