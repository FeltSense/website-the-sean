import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-4">
              The Sean Nguyen Law Firm
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Trusted legal representation for Port Arthur families. Experienced, local, and dedicated to your success.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col space-y-3">
              <Link 
                href="#services" 
                className="text-gray-400 hover:text-primary-500 transition-colors duration-200"
              >
                Services
              </Link>
              <Link 
                href="#about" 
                className="text-gray-400 hover:text-primary-500 transition-colors duration-200"
              >
                About
              </Link>
              <Link 
                href="#contact" 
                className="text-gray-400 hover:text-primary-500 transition-colors duration-200"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="flex flex-col space-y-4">
              <a 
                href="tel:+14095480069"
                className="flex items-start gap-3 text-gray-400 hover:text-primary-500 transition-colors duration-200 group"
              >
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>+1 409-548-0069</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <address className="not-italic leading-relaxed">
                  3444 Gulfway Dr<br />
                  Port Arthur, TX 77642, USA
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} The Sean Nguyen Law Firm. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}