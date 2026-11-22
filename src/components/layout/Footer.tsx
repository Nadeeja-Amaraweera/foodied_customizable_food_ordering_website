import React, { useState } from 'react';

export interface FooterProps {
  onToast?: (message: string) => void;
  onNewsletterSubscribe?: (email: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onToast, onNewsletterSubscribe }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (onNewsletterSubscribe) {
      onNewsletterSubscribe(newsletterEmail);
    } else if (onToast) {
      onToast('Thank you for subscribing to our newsletter!');
    }
    setNewsletterEmail('');
  };

  return (
    <footer id="contact" className="bg-[#152013] border-t border-white/10 mt-16 py-16 px-4 sm:px-8 text-white scroll-mt-20 relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Menu */}
        <div>
          <h4 className="text-lg font-extrabold mb-4 text-white">Menu</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#C5CCBF]">
            <li>
              <a href="#home" className="hover:text-[#8BC849] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#why-choose" className="hover:text-[#8BC849] transition">
                Why Choose
              </a>
            </li>
            <li>
              <a href="#chefs" className="hover:text-[#8BC849] transition">
                Special Chef&apos;s
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2: Help */}
        <div>
          <h4 className="text-lg font-extrabold mb-4 text-white">Help</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#C5CCBF]">
            <li>
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onToast?.('Privacy Policy opened');
                }}
                className="hover:text-[#8BC849] transition"
              >
                Privacy
              </a>
            </li>
            <li>
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault();
                  onToast?.('Terms & Conditions opened');
                }}
                className="hover:text-[#8BC849] transition"
              >
                Terms &amp; Condition
              </a>
            </li>
            <li>
              <a
                href="#policy"
                onClick={(e) => {
                  e.preventDefault();
                  onToast?.('Food Safety & Refund Policy opened');
                }}
                className="hover:text-[#8BC849] transition"
              >
                Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us Section */}
        <div id="contact-us" className="scroll-mt-24">
          <h4 className="text-lg font-extrabold mb-4 text-white">Contact Us</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#C5CCBF]">
            <li>
              <span className="font-semibold text-white">Phone:</span> +123 456 789
            </li>
            <li>
              <span className="font-semibold text-white">Email:</span> Info@Foodied.Com
            </li>
            <li>
              <span className="font-semibold text-white">Address:</span> 1245, New York, USA
            </li>
          </ul>
        </div>

        {/* Column 4: Subscribe Our Newsletter */}
        <div>
          <h4 className="text-lg font-extrabold mb-4 leading-snug text-white">
            Subscribe Our <br />
            <span className="text-[#8BC849]">Newsletter</span>
          </h4>
          <form
            onSubmit={handleSubscribe}
            className="flex items-center bg-[#202F1D] rounded-full overflow-hidden shadow-sm border border-white/12 mt-2 p-1"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter Your Email"
              className="w-full px-3.5 py-2 text-xs text-white placeholder-[#929D91] bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#8BC849] hover:bg-[#A0D65B] text-[#1B2819] font-bold text-xs px-4 py-2 rounded-full shrink-0 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Unsplash Photography Attributions */}
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929D91]">
        <p>&copy; {new Date().getFullYear()} Foodied Inc. All rights reserved. Artisan food crafted with care.</p>
        <p className="text-[11px] text-[#929D91] text-center sm:text-right">
          Culinary photography courtesy of contributors on Unsplash (Fabrizio Manno, Jason Leung, Lily Banse, Maja Petric, Chantal Garnier, Anna Pelzer, Aurélien Lemasson-Théobald, Amirali Mirhashemian, Robin Stickel, Jay Wennington).
        </p>
      </div>
    </footer>
  );
};

export default Footer;
