const items = [
  {
    src: "/gallery-salon.png",
    title: "Açık plan yaşam",
    alt: "Modern açık plan salon ve mutfak genel görünümü",
  },
  {
    src: "/gallery-mutfak.png",
    title: "Mutfak",
    alt: "Çağdaş mutfak tasarımı",
  },
  {
    src: "/gallery-yatak-odasi.png",
    title: "Yatak odası",
    alt: "Ahşap detaylı yatak odası",
  },
  {
    src: "/gallery-peyzaj.png",
    title: "Peyzaj",
    alt: "Düzenlenmiş bahçe ve peyzaj",
  },
  {
    src: "/gallery-ofis.png",
    title: "Çalışma alanı",
    alt: "Özel tasarım çalışma masası ve raf sistemi",
  },
];

export default function ProjectGallery() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {items.map((item) => (
          <figure
            key={item.src}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1E40]/90 to-transparent p-4 pt-12">
              <p className="text-sm font-semibold text-white">{item.title}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
