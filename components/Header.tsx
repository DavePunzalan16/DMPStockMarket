import Link from "next/link"
import Image from "next/image"
import Navitems from "./Navitems"
import UserDropdown from "./UserDropdown"

const Header = () => {
  return (
    <header className="sticky top-0 header">
      <div className="container header-wrapper">
        <Link href="/">
          <Image src="/images/SimpleNoBg.png" alt="Stocks App Logo" className="h-6 w-auto cursor-pointer" width={140} height={32} />
        </Link>
        <nav className="hidden sm:block">
          <Navitems />
        </nav>

        <UserDropdown />
      </div>
    </header>
  )
}

export default Header