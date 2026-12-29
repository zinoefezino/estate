"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import {
  createProperty,
  updateProperty,
  type PropertyFormState,
} from "@/app/actions/properties";

type ExistingImage = {
  id: string;
  url: string;
  isPrimary: boolean;
};

type PropertyDefaults = {
  id?: string;
  title?: string;
  description?: string;
  price?: number;
  location?: string;
  beds?: number;
  baths?: number;
  sqft?: number;
  propertyType?: string;
  listingType?: string;
  status?: string;
  featured?: boolean;
  images?: ExistingImage[];
};

const initialState: PropertyFormState = {};

export default function PropertyForm({ property }: { property?: PropertyDefaults }) {
  const isEdit = Boolean(property?.id);
  const action = isEdit
    ? updateProperty.bind(null, property!.id!)
    : createProperty;

  const [state, formAction, pending] = useActionState(action, initialState);
  const [keptImages, setKeptImages] = useState<ExistingImage[]>(
    property?.images || []
  );

  function removeImage(url: string) {
    setKeptImages((prev) => prev.filter((img) => img.url !== url));
  }
  function moveImage(index: number, dir: number) {
    setKeptImages((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }
  function makePrimary(index: number) {
    setKeptImages((prev) => [prev[index], ...prev.filter((_, i) => i !== index)]);
  }

  return (
    <form action={formAction} className="space-y-6" encType="multipart/form-data">
      {keptImages.map((img) => (
        <input key={img.url} type="hidden" name="keepImages" value={img.url} />
      ))}

      {state?.error && (
        <div className="rounded-xl bg-copper/10 px-4 py-3 text-sm text-navy">
          {state.error}
        </div>
      )}

      <h2 className="text-lg font-extrabold text-navy">Home details</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title" placeholder="5 Bedroom Duplex with BQ" name="title" defaultValue={property?.title} required />
        <Field
          label="Location"
          name="location"
          defaultValue={property?.location}
          required
          placeholder="GRA, Warri"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-navy">Description</label>
        <textarea
          name="description"
          required
          rows={5}
          defaultValue={property?.description}
          className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy outline-none focus:border-copper"
        />
      </div>

      <h2 className="text-lg font-extrabold text-navy">Price and size</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Field
          label="Price in naira" placeholder="180000000"
          name="price"
          type="number"
          step="1"
          min="1"
          defaultValue={property?.price?.toString()}
          required
        />
        <Field
          label="Beds"
          name="beds"
          type="number"
          min="0"
          defaultValue={property?.beds?.toString() ?? "1"}
          required
        />
        <Field
          label="Baths"
          name="baths"
          type="number"
          min="0"
          defaultValue={property?.baths?.toString() ?? "1"}
          required
        />
        <Field
          label="Size in sqm" placeholder="650"
          name="sqft"
          type="number"
          min="1"
          defaultValue={property?.sqft?.toString()}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Select
          label="Property Type"
          name="propertyType"
          defaultValue={property?.propertyType || "house"}
          options={[
            { value: "duplex", label: "Duplex" },
            { value: "bungalow", label: "Bungalow" },
            { value: "flat", label: "Flat" },
            { value: "apartment", label: "Apartment" },
            { value: "land", label: "Land" },
            { value: "shop", label: "Shop" },
          ]}
        />
        <Select
          label="Listing Type"
          name="listingType"
          defaultValue={property?.listingType || "sale"}
          options={[
            { value: "sale", label: "For Sale" },
            { value: "rent", label: "For Rent" },
          ]}
        />
        <Select
          label="Status"
          name="status"
          defaultValue={property?.status || "available"}
          options={[
            { value: "available", label: "Available" },
            { value: "sold", label: "Sold" },
            { value: "rented", label: "Rented" },
          ]}
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-navy">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={property?.featured}
          className="h-4 w-4 rounded border-navy/20 text-navy"
        />
        Show in featured listings
      </label>

      {keptImages.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium text-navy">Current images — first is primary, use arrows to reorder</p>
          <div className="flex flex-wrap gap-3">
            {keptImages.map((img, index) => (
              <div key={img.url} className="w-32">
                <div className="relative h-24 w-32 overflow-hidden rounded-xl">
                  <Image src={img.url} alt="" fill className="object-cover" />
                  {index === 0 && <span className="absolute left-1 top-1 rounded-full bg-copper px-2 py-0.5 text-xs font-bold text-white">Primary</span>}
                  <button type="button" onClick={() => removeImage(img.url)} className="absolute right-1 top-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-copper">Remove</button>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  <button type="button" aria-label="Move image earlier" onClick={() => moveImage(index,-1)} className="rounded-full border border-navy/20 bg-white px-2 py-1 text-xs font-semibold text-navy">←</button>
                  <button type="button" aria-label="Move image later" onClick={() => moveImage(index,1)} className="rounded-full border border-navy/20 bg-white px-2 py-1 text-xs font-semibold text-navy">→</button>
                  {index !== 0 && <button type="button" onClick={() => makePrimary(index)} className="rounded-full border border-navy bg-white px-2 py-1 text-xs font-semibold text-navy">Make primary</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-sm font-medium text-navy">
          {isEdit ? "Add more images" : "Images"}
        </label>
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          className="block w-full text-sm text-navy file:mr-4 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
        />
        <p className="mt-1 text-xs text-navy/50">
          First image becomes the primary photo. JPEG, PNG, or WebP. Keep each image under about 4 MB (total upload under 10 MB).
        </p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-navy px-6 py-4 text-sm font-bold text-white hover:bg-copper disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Saving..." : isEdit ? "Save changes" : "Create property"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required,
  placeholder,
  step,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
  placeholder?: string;
  step?: string;
  min?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy">{label}</label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        step={step}
        min={min}
        className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy outline-none focus:border-copper"
      />
    </div>
  );
}

function Select({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy">{label}</label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy outline-none focus:border-copper"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
