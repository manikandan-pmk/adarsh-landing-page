
import logo from '/logo.png';

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="h-dvh w-full flex flex-col overflow-hidden bg-white text-gray-800">

      {/* Header */}
      <header className="shrink-0 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Adarsh Dental Clinic"
              className="h-10 w-auto object-contain"
            />

            <div>
              <h2 className="text-sm md:text-base font-semibold text-gray-900">
                Adarsh Dental Clinic
              </h2>
              
            </div>
          </div>

          <span className="hidden sm:block text-sm text-gray-500">
            Bringing Smiles
          </span>

        </div>
      </header>

      {/* Main */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-5 py-4 overflow-hidden">

        <section className="w-full max-w-3xl mx-auto text-center flex flex-col items-center">

          {/* Clinic Logo */}
          <div className="mb-5 md:mb-7">
            <img
              src={logo}
              alt="Adarsh Dental Clinic"
              className="w-36 sm:w-44 md:w-52 max-h-32 md:max-h-36 object-contain"
            />
          </div>

          {/* Status */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 mb-5 md:mb-7">
            <span className="h-2 w-2 rounded-full bg-green-500 " />

            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-600">
              Website Under Construction
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight text-gray-900">
            A brighter smile
            <br />
            is on its way.
          </h1>


          {/* Divider */}
          <div className="w-16 h-px bg-gray-300 my-5 md:my-7" />

          {/* Bottom Message */}
          <div>
            <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
              Thank you for your patience!
            </p>

            <p className="mt-2 text-xs sm:text-sm text-gray-500">
              We can't wait to see you smile.
            </p>
          </div>

        </section>
      </main>

      {/* Footer */}
      
{/* Footer */}
<footer className="shrink-0 border-t border-gray-200 bg-white">
  <div className="max-w-7xl mx-auto px-5 md:px-10 min-h-16 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">

    <p className="text-xs sm:text-sm text-gray-500">
      © {year} Adarsh Dental Clinic. All rights reserved.
    </p>

    
<a
  href="https://zoidics.com/?utm_source=adarshdentalclinic.com&utm_medium=website&utm_campaign=footer_credit"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3 group"
>
  <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
    Developed By
  </span>

  <img
    src="/Zoidics_Logo.png"
    alt="Zoidics Software Solutions"
    className="w-32 sm:w-36 h-auto object-contain"
  />
</a>

  </div>
</footer>


    </div>
  );
}
