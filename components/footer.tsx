export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black dark:from-black dark:to-slate-950 text-white py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 mb-12">
          <div>
            <h3 className="font-black text-2xl mb-4">Sumesh Gajmer</h3>
            <p className="text-slate-300 font-medium">Senior Backend Engineer</p>
            <p className="text-slate-400 text-sm mt-3 font-medium">Building scalable systems that power fintech</p>
          </div>
          
          <div>
            <h4 className="font-black text-lg mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-slate-300 hover:text-white transition-all duration-200 font-medium hover:translate-x-1 inline-block">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-300 hover:text-white transition-all duration-200 font-medium hover:translate-x-1 inline-block">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-white transition-all duration-200 font-medium hover:translate-x-1 inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-lg mb-2 tracking-tight">Location</h4>
            <p className="text-slate-300 font-medium">Kathmandu, Nepal</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 text-center text-slate-400 font-medium">
          <p>© {currentYear} Sumesh Gajmer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
