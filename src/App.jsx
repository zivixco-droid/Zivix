import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-primary-black text-pure-white">
      <header className="flex items-center justify-between px-8 py-6 border-b border-border-gray/20">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-electric-blue">ZIVIX</span>
        </h1>
        <nav className="flex gap-6 text-sm text-mid-gray">
          <a href="#" className="hover:text-pure-white transition-colors">Services</a>
          <a href="#" className="hover:text-pure-white transition-colors">Work</a>
          <a href="#" className="hover:text-pure-white transition-colors">Contact</a>
        </nav>
      </header>

      <main className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          We Build<br />
          <span className="text-electric-blue">Operational Apps</span>
        </h2>
        <p className="text-lg text-mid-gray max-w-xl mb-10">
          Custom, high-performance software that eliminates manual workflows
          and spreadsheet-dependency — no templates, no bloat.
        </p>
        <a
          href="#"
          className="inline-block bg-electric-blue text-pure-white font-semibold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity"
        >
          Let's Talk
        </a>
      </main>

      <footer className="border-t border-border-gray/20 px-8 py-6 text-center text-sm text-mid-gray">
        &copy; {new Date().getFullYear()} ZIVIX. All rights reserved.
      </footer>
    </div>
  )
}

export default App