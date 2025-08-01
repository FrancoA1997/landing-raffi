import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import Image from "next/image";
import placeholder from "../public/test.png";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image src={placeholder} width={70} height={15} alt="logo" />
          <span className="font-bold">Infinite Systems</span>
        </Link>

        <div className="ml-auto flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            Contacto
          </Button>
        </div>
      </div>
    </header>
  );
}
