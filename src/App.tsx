
import logo from '/logo.png';

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="h-screen w-full flex flex-col bg-white text-gray-800 overflow-hidden">

      {/* Header */}
      <header className="shrink-0 w-full px-5 md:px-12 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Adarsh Dental Clinic"
            className="h-9 md:h-11 w-auto object-contain"
          />
          <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">
            Adarsh Dental Clinic
          </span>
        </div>

        <div className="hidden sm:block text-xs md:text-sm font-medium text-gray-500">
          Bringing Smiles
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-5 py-3 relative overflow-hidden">

        {/* Background decorations */}
        <div className="absolute -top-16 -left-16 w-56 h-56 bg-pink-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

        <section className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center">

          {/* Logo */}
          <div className="mb-4 md:mb-5">
            <img
              src={logo}
              alt="Adarsh Dental Clinic Logo"
              className="w-36 sm:w-40 md:w-52 h-auto max-h-32 md:max-h-40 object-contain"
            />
          </div>

          {/* Status */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-100 mb-4 md:mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-600" />
            </span>

            <span className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-pink-700">
              Website Under Construction
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight text-gray-900">
            A brighter smile is
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-700 to-fuchsia-500">
              on its way.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-3 md:mt-4 text-xs sm:text-sm md:text-base leading-6 text-gray-500 max-w-lg mx-auto">
            We're carefully preparing a fresh online experience
            for you. Our website is currently under construction,
            but we'll be ready to welcome you soon.
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 my-4 md:my-5">
            <div className="h-px w-12 bg-pink-200" />
            <div className="h-2 w-2 rounded-full bg-pink-600" />
            <div className="h-px w-12 bg-pink-200" />
          </div>

          {/* Footer message */}
          <div className="space-y-1">
            <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
              Thank you for your patience!
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              We can't wait to see you smile.
            </p>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="shrink-0 border-t border-gray-100 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center">
          <p className="text-[10px] sm:text-xs text-gray-400">
            © {year} Adarsh Dental Clinic. All rights reserved.
          </p>

          <p className="text-[10px] sm:text-xs text-gray-400">
            Bringing Smiles, One Visit at a Time.
          </p>
        </div>
      </footer>

    </div>
  );
}
