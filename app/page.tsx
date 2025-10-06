import { Navbar } from "@/components";
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
    < Navbar />
    <main className="flex flex-col items-center p-24">
      <span className="text-5xl">
        Hola Mundo
      </span>   
    </main>
    </>
  );
}
