import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Top gold separator */}
      <div className="w-full h-[2px] bg-[#F1C338]" />

      <footer className="bg-black text-[#F1C338] py-10">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          {/* Responsive Navigation Links */}
          <nav className="w-full">
            <ul
              className="
                grid 
                grid-cols-1 
                md:grid-cols-3 
                lg:grid-cols-5 
                gap-y-4 
                md:gap-y-6 
                lg:gap-y-8 
                text-center 
                text-sm sm:text-base 
                font-semibold 
                list-none 
                p-0 
                m-0
              "
            >
              {/* Row 1 (3 items on md, 5 on lg) */}
              <li>
                <Link
                  to="/contactus"
                  className="hover:underline underline-offset-4 transition-all block py-2"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/pricing"
                  className="hover:underline underline-offset-4 transition-all block py-2"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:underline underline-offset-4 transition-all block py-2"
                >
                  Privacy Policy
                </Link>
              </li>

              {/* Row 2 (centered on md) */}
              <li className="md:col-span-1 md:col-start-2 lg:col-start-auto">
                <Link
                  to="/terms"
                  className="hover:underline underline-offset-4 transition-all block py-2"
                >
                  Terms &amp; Conditions
                </Link>
              </li>

              <li>
                <Link
                  to="/refund-policy"
                  className="hover:underline underline-offset-4 transition-all block py-2"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </nav>

          {/* Bottom Row */}
          <div className="border-t border-[#F1C338]/40 pt-6 flex flex-col items-center gap-4 text-sm sm:text-base text-center">
            <p>
              &copy; {year}{" "}
              <span className="font-semibold">GrahyamAstro.com</span> | All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
