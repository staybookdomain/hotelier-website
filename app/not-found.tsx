import Link from "next/link";
import { Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Building2 className="h-16 w-16 text-gray-400" />
      <h1 className="mt-6 font-playfair text-4xl">This property is not listed with StayBook</h1>
      <p className="mt-3 text-gray-600">If you believe this is an error, please contact support@staybook.in</p>
      <Link href="https://staybook.in" className="mt-6 text-brand hover:underline">Back to staybook.in</Link>
    </main>
  );
}
