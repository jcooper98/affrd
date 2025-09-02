import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen grid place-items-center p-10">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-3xl font-semibold">Know what you can truly afford</h1>
        <p className="text-gray-600">A bank-ready, step-by-step intake that turns your real income, debts, and goals into a clear purchase power estimate.</p>
        <Link href="/onboarding" className="inline-flex items-center px-5 py-3 rounded bg-black text-white">Start onboarding</Link>
      </div>
    </div>
  );
}
