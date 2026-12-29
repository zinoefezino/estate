"use client";

import { togglePropertyStatus, deleteProperty } from "@/app/actions/properties";

export function StatusToggleButton({
  propertyId,
  listingType,
  status,
}: {
  propertyId: string;
  listingType: string;
  status: string;
}) {
  const label =
    status === "available"
      ? listingType === "rent"
        ? "Mark rented"
        : "Mark sold"
      : "Mark available";

  return (
    <form action={togglePropertyStatus.bind(null, propertyId)}>
      <button
        type="submit"
        className="rounded-full border border-navy/10 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy/5"
      >
        {label}
      </button>
    </form>
  );
}

export function DeletePropertyButton({ propertyId }: { propertyId: string }) {
  return (
    <form
      action={deleteProperty.bind(null, propertyId)}
      onSubmit={(e) => {
        if (!confirm("Delete this property permanently?")) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-full border border-copper/40 px-3 py-1.5 text-xs font-semibold text-copper hover:bg-copper/10"
      >
        Delete
      </button>
    </form>
  );
}
