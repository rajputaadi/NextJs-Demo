import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-400 to-pink-300 dark:from-gray-900 dark:via-gray-800 dark:to-black font-sans">
      <main className="flex flex-col items-center justify-center rounded-3xl shadow-2xl bg-white p-10 md:p-20 max-w-xl w-full border border-white/40 dark:border-zinc-200/40 backdrop-blur-md">
        <Image
          className="mb-6"
          src="/next.svg"
          alt="Next.js Logo"
          width={120}
          height={30}
          priority
        />
        <h1 className="text-5xl font-extrabold text-indigo-700 text-center mb-4 drop-shadow-lg">
          Hello, World!
        </h1>
        <p className="text-xl text-zinc-700 text-center mb-8">
          from <span className="font-bold text-fuchsia-700">Solariotech</span>
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-pink-400 rounded-full mb-6" />
        <p className="text-md text-zinc-500 text-center">
          Created with love by Aditya
        </p>
      </main>
    </div>
  );
}
