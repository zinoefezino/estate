import Link from "next/link";
import PropertyForm from "@/components/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link href="/agent/properties" className="text-sm font-medium text-navy">
          ← Back to properties
        </Link>
        <h1 className="mt-3 text-3xl font-extrabold text-navy">Add property</h1>
        <p className="mt-1 text-navy/60">Create a new listing with photos and details.</p>
      </div>
      <div className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-8">
        <PropertyForm />
      </div>
    </div>
  );
}
