import Link from "next/link";
import { Suspense } from "react";
import { BASE_URL } from "@/config/config";
import Image from "next/image";
import HeaderScroll from "./HeaderScroll";
import "./header.css";

export interface ChildItemInterface {
  title: string;
  slug: string;
  overwrite_url: string;
  target_blank: string;
  display_order?:number;
  children?: ChildItemInterface[];
}

export interface HeaderMenuItem {
  title: string;
  slug: string;
  overwrite_url: string;
  target_blank: string;
  display_order?:number;
  children?: ChildItemInterface[];
}

export interface HamburgerMenuItem {
  title: string;
  slug: string;
  overwrite_url:string | null;
  children?: HamburgerMenuItem[] | [];
  target_blank:number;
}

const HeaderLogo = () => {
  return (
    <Link href={BASE_URL ?? "/"} className="site_navbar">
      <Image
        src="/images/logo.webp"
        width={344}
        height={63}
        className="img-fluid main_logo"
        alt="JNU Logo"
        loading="eager"
        fetchPriority="high"
      />
      <Image
        src="/images/naacgrade-a-logo.webp"
        width={188}
        height={61}
        className="img-fluid main_logo"
        alt="JNU"
        loading="eager"
        fetchPriority="high"
      />

    </Link>
  );
};

export default async function Header() {
  return (
    <>
      <Suspense fallback={null}>
        <HeaderScroll>
          <div className="container-fluid">
            <HeaderLogo />

            <ul className="site_nav">
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/events">Events</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
          </div>
        </HeaderScroll>
      </Suspense>
    </>
  );
}
