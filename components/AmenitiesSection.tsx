export default function AmenitiesSection({ amenities, primaryColor }: { amenities: string[]; primaryColor: string }) {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: `${primaryColor}0D` }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 className="text-center font-playfair text-4xl">What We Offer</h2>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
          {amenities.map((item, index) => (
            <div key={index} className="rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="mt-3 text-sm font-medium text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
