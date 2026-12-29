import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAgent } from "@/lib/auth";
import { redirect } from "next/navigation";
import { formatPrice, listingBadge, primaryImage } from "@/lib/format";
import { DeletePropertyButton, StatusToggleButton } from "@/components/PropertyActions";
import Image from "next/image";

export default async function AgentPropertiesPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; type?: string }> }) {
  const params = await searchParams;
  const q = (params.q || "").trim().toLowerCase();
  const auth = await requireAgent();
  if (!auth) redirect("/agent/login");

  const allProperties = await prisma.property.findMany({
    where: { agentId: auth.agent.id },
    include: { images: true, _count: { select: { inquiries: true } } },
    orderBy: { updatedAt: "desc" },
  });

  const properties = allProperties.filter((property: (typeof allProperties)[number]) =>
    (!q || `${property.title} ${property.location}`.toLowerCase().includes(q)) &&
    (!params.status || property.status === params.status) &&
    (!params.type || property.listingType === params.type)
  );
  const pill = (active: boolean) => `rounded-full px-4 py-2 text-sm font-bold ${active ? "bg-copper text-white" : "border border-navy bg-white text-navy"}`;
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">Properties</h1>
          <p className="mt-1 text-navy/60">{properties.length} of {allProperties.length} listings</p>
        </div>
        <Link
          href="/agent/properties/new"
          className="rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-copper"
        >
          Add property
        </Link>
      </div>

      <form className="flex flex-col gap-3 sm:flex-row" action="/agent/properties">
        <input name="q" defaultValue={params.q || ""} placeholder="Search title or area, GRA, Effurun" className="w-full rounded-full border border-navy/15 bg-white px-5 py-3 text-navy outline-none focus:border-copper" />
        <button className="rounded-full bg-navy px-6 py-3 font-bold text-white hover:bg-copper">Search</button>
      </form>
      <div className="flex flex-wrap gap-2">
        <Link href="/agent/properties" className={pill(!params.status && !params.type)}>All</Link>
        <Link href="/agent/properties?type=sale" className={pill(params.type === "sale")}>For sale</Link>
        <Link href="/agent/properties?type=rent" className={pill(params.type === "rent")}>For rent</Link>
        <Link href="/agent/properties?status=available" className={pill(params.status === "available")}>Available</Link>
        <Link href="/agent/properties?status=sold" className={pill(params.status === "sold")}>Sold</Link>
        <Link href="/agent/properties?status=rented" className={pill(params.status === "rented")}>Rented</Link>
      </div>
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white">
        <div className="divide-y divide-navy/10">
          {properties.map((property: (typeof properties)[number]) => (
            <div
              key={property.id}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={primaryImage(property.images)}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <Link
                    href={`/agent/properties/${property.id}/edit`}
                    className="font-semibold text-navy hover:text-navy"
                  >
                    {property.title}
                  </Link>
                  <p className="text-sm text-navy/50">
                    {formatPrice(property.price, property.listingType)} ·{" "}
                    {listingBadge(property.listingType, property.status)} ·{" "}
                    {property._count.inquiries} inquiries
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusToggleButton
                  propertyId={property.id}
                  listingType={property.listingType}
                  status={property.status}
                />
                <Link
                  href={`/listings/${property.id}`}
                  className="rounded-full border border-navy/10 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy/5"
                >
                  View
                </Link>
                <Link
                  href={`/agent/properties/${property.id}/edit`}
                  className="rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Edit
                </Link>
                <DeletePropertyButton propertyId={property.id} />
              </div>
            </div>
          ))}
          {properties.length === 0 && (
            <div className="p-10 text-center text-navy/50">
              {allProperties.length ? "No listings match this search. " : "No properties yet. "}
              <Link href="/agent/properties/new" className="font-medium text-navy">
                Create your first listing
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
