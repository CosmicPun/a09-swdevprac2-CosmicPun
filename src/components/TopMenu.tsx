import Image from "next/image";
import TopMenuItem from "./TopMenuItem";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import Link from "next/link";

export default async function TopMenu() {
  const session = await getServerSession(authOptions);
  return (
    <div className="h-[50px] bg-white fixed top-0 left-0 right-0 z-30 border-t border-b border-gray-300 flex flex-row text-black px-2 py-1 items-center">
      {session ? (
        <Link href="/api/auth/signout" className="text-cyan-600 text-sm px-2">
          Sign-Out
        </Link>
      ) : (
        <Link href="/api/auth/signin" className="text-cyan-600 text-sm px-2">
          Sign-In
        </Link>
      )}
      <div className="flex flex-row-reverse ml-auto items-center">
        <Image src={'/img/logo.png'} className="h-full w-auto" alt='Logo' width={0} height={0} sizes="100vh" />
        <TopMenuItem title='Booking' pageRef='/booking' />
      </div>
    </div>
  );
}