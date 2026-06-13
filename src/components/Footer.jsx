import { FaUtensils, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
  FaInstagram,
} from 'react-icons/fa'

const supportLinks = [
  { label: 'Register', action: 'auth' },
  { label: 'Forum', href: '#' },
  { label: 'Affiliate', href: '#' },
  { label: 'FAQ', href: '#faq' }
]

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#explore-food' },
  { label: 'About Us', href: '#about' },
  { label: 'My Orders', href: '#my-orders' },
]

const socialIcons = [
  { Icon: FaFacebookF, label: 'Facebook', href: '#' },
  { Icon: FaTwitter, label: 'Twitter', href: '#' },
  { Icon: FaYoutube, label: 'YouTube', href: '#' },
  { Icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { Icon: FaInstagram, label: 'Instagram', href: '#' },
]

export default function Footer({ onOpenAuth }) {
  return (
    <footer id="footer" className="bg-dark text-white pt-16 pb-8 border-t-4 border-brand">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Contact */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-10 h-10 bg-brand rounded-full flex items-center justify-center shadow-lg shadow-brand/20">
                <FaUtensils className="text-white text-base" />
              </span>
              <span className="font-display font-bold text-2xl tracking-wide">Foodies</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              We deliver the best, freshest, and most delicious meals right to your doorstep. Good food choices are good investments.
            </p>
            <div className="space-y-3 text-sm text-white/70">
              <p className="flex items-center gap-3"><FaMapMarkerAlt className="text-brand" /> 123 Flavor Street, Food City</p>
              <p className="flex items-center gap-3"><FaPhoneAlt className="text-brand" /> +1 (800) 123-4567</p>
              <p className="flex items-center gap-3"><FaEnvelope className="text-brand" /> hello@foodies.com</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-brand hover:pl-2 transition-all duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support & Community */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 relative inline-block">
              Support & Legal
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href || '#'} 
                    onClick={(e) => {
                      if (link.action === 'auth') {
                        e.preventDefault();
                        if (onOpenAuth) onOpenAuth();
                      } else if (link.href === '#') {
                        e.preventDefault();
                        alert(link.label + " page is coming soon!");
                      }
                    }}
                    className="text-sm text-white/60 hover:text-brand hover:pl-2 transition-all duration-300 cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter / Social */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 relative inline-block">
              Follow Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-brand rounded-full"></span>
            </h4>
            <p className="text-white/60 text-sm mb-4">
              Join our community on social media for the latest updates and delicious offers.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialIcons.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-brand hover:border-brand flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Foodies. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <a href="#" className="hover:text-brand transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
