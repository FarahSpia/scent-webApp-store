import Link from "next/link";
import navData from "./navbarData";

export default function Navbar() {
  return (
    <nav aria-label="منوی اصلی" className="w-full">
      <ul className="flex items-center gap-7">
        {navData.map((item) => (
          <li key={item.id}>
            <Link
              href={item.path}
              className="text-dark-background hover:text-light-success transition-colors duration-200 font-medium text-md"
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
