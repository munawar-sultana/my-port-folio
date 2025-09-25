export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          My Portfolio
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Welcome to my personal website – I am Doctor Munawar Sultana of Gaynae and obstetrics.
        </p>
      </section>

      {/* Profile Image */}
      <section className="mb-12">
        <img
          src="/sultana.jpg" // 👉 اپنی تصویر public/profile.jpg میں رکھیں
          alt="My Photo"
          className="w-40 h-40 rounded-full shadow-lg border-4 border-white"
        />
      </section>

      {/* Skills / About */}
      <section className="max-w-2xl text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">+923013668095</h2>
        <p className="text-gray-600 leading-relaxed">
          I am a passionate developer who loves building modern, responsive, and
          clean websites using Next.js, TypeScript, and TailwindCSS. This is a
          simple demo portfolio homepage.
        </p>
      </section>
    </main>
  );
}
