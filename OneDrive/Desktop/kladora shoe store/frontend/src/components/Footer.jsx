import { Link } from 'react-router-dom';
import NewsletterSignup from './NewsletterSignup';
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaThreads,
} from 'react-icons/fa6';
import footerBg from "../assets/footer-bg.png";
import newsletterBg from "../assets/newsletter-bg.png";

const SOCIALS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1LdDqLmQ5X/',
    Icon: FaFacebook,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/_kladora',
    Icon: FaInstagram,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@kladora._',
    Icon: FaTiktok,
  },
  {
    name: 'Threads',
    href: 'https://www.threads.net/@_kladora',
    Icon: FaThreads,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/254117407224',
    Icon: FaWhatsapp,
  },
];

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-black/10
        dark:border-white/10

        /* Background colour fills the entire footer */
        bg-[#e7e3dc]
        dark:bg-[#171717]
      "
    >

      {/* =========================================================
          BACKGROUND IMAGE
          ========================================================= */}
      <img
        src={footerBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object center z-0"

      />

      {/* =========================================================
          MAIN FOOTER CONTENT
          z-20 keeps all text ABOVE the image and overlay.
          ========================================================= */}
      <div className="relative z-20">

        {/* =======================================================
            NEWSLETTER
            ======================================================= */}
        <div
          className="
            relative
            z-20
            overflow-hidden
            bg-cover
            bg-center
            bg-no-repeat
          "
          style={{
            backgroundImage: `url(${newsletterBg})`,
          }}
        >
          <NewsletterSignup />
        </div>


        {/* =======================================================
            FOOTER COLUMNS
            ======================================================= */}
        <div
          className="
            max-w-7xl
            mx-auto
            px-6
            pt-14
            pb-10

            grid
            md:grid-cols-4
            gap-10

            text-black
            dark:text-white
          "
        >

          {/* =====================================================
              KLADORA
              ===================================================== */}
          <div>
            <span
              className="
                text-black
                dark:text-white
                font-bold
                tracking-[0.15em]
                text-xl
              "
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              KLADORA
            </span>

            <p
              className="
                text-gray-700
                dark:text-gray-300
                text-sm
                mt-3
                max-w-xs
                leading-relaxed
              "
            >
              Kick it with us beyond the drop — follow, connect,
              and stay in the loop for all things fresh and exclusive.
            </p>

          </div>


          {/* =====================================================
              COMPANY
              ===================================================== */}
          <div>

            <h3
              className="
                text-black
                dark:text-white
                text-sm
                font-semibold
                uppercase
                tracking-widest
                mb-4
              "
            >
              Company
            </h3>

            <ul
              className="
                space-y-2
                text-gray-700
                dark:text-gray-300
                text-sm
              "
            >

              <li>
                <Link
                  to="/about"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  About Us
                </Link>
              </li>

              <li>
                <a
                  href="mailto:kladora.hq@gmail.com"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  kladora.hq@gmail.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+254117407224"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  +254 117 407 224
                </a>
              </li>

            </ul>

          </div>


          {/* =====================================================
              LINKS
              ===================================================== */}
          <div>

            <h3
              className="
                text-black
                dark:text-white
                text-sm
                font-semibold
                uppercase
                tracking-widest
                mb-4
              "
            >
              Links
            </h3>

            <ul
              className="
                space-y-2
                text-gray-700
                dark:text-gray-300
                text-sm
              "
            >

              <li>
                <Link
                  to="/shop"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  Store
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  New Arrivals
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="
                    hover:text-[#b59655]
                    dark:hover:text-[#d8bd82]
                    transition-colors
                  "
                >
                  Trending Products
                </Link>
              </li>

            </ul>

          </div>


          {/* =====================================================
              SOCIAL MEDIA
              ===================================================== */}
          <div className="bg-[#e7e3dc] dark:bg-[#171717] rounded-2xl p-6">
            <h3
              className="
                text-black
                dark:text-white
                text-sm
                font-semibold
                uppercase
                tracking-widest
                mb-4
              "
            >
              Social Media
            </h3>

            <div className="flex gap-3">

              {SOCIALS.map((s) => {

                const Icon = s.Icon;

                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="
                      w-9
                      h-9
                      rounded-full

                      border
                      border-black/15
                      dark:border-white/20

                      flex
                      items-center
                      justify-center

                      text-black
                      dark:text-white

                      hover:border-[#b59655]
                      dark:hover:border-[#d8bd82]

                      hover:text-[#b59655]
                      dark:hover:text-[#d8bd82]

                      transition-colors

                      text-xs
                    "
                  >
                    <Icon size={16} />
                  </a>
                );

              })}

            </div>

          </div>

        </div>


        {/* =======================================================
            BOTTOM FOOTER BAR
            ======================================================= */}
        <div
          className="
            border-t
            border-black/10
            dark:border-white/10

            py-6
            px-6

            flex
            flex-col
            sm:flex-row
            items-center
            justify-between

            gap-3

            max-w-7xl
            mx-auto

            text-gray-700
            dark:text-gray-300

            text-xs
          "
        >

          <p>
            © {new Date().getFullYear()} KLADORA. All Rights Reserved.
          </p>

          <div className="flex gap-4">

            <a
              href="#"
              className="
                hover:text-[#b59655]
                dark:hover:text-[#d8bd82]
                transition-colors
              "
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="
                hover:text-[#b59655]
                dark:hover:text-[#d8bd82]
                transition-colors
              "
            >
              Terms of Service
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}