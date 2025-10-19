import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="bg-black bg-cover bg-center shadow-md sticky top-0 z-50"
      style={{
        backgroundImage: "url(https://res.cloudinary.com/da1iuokin/image/upload/v1760822460/Astrology_Background_blsyqj.jpg)",
      }}
    >
      <div className="flex items-center justify-center py-5 bg-black/60">
        <Link to="/">
          <h1 className="text-[#F1C338] font-extrabold text-4xl sm:text-5xl tracking-wide select-none transition-transform duration-200 hover:scale-105 hover:drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
            𝓖𝓻𝓪𝓱𝔂𝓪𝓶 𝓐𝓼𝓽𝓻𝓸
          </h1>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
