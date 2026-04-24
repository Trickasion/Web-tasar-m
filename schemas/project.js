// schemas/project.js
export default {
  name: "project",
  title: "FKB Projeleri",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Proje Başlığı",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Anahtar Teslim Tadilat", value: "anahtar-teslim" },
          { title: "İç Mimari & Dekorasyon", value: "ic-mimari" },
          { title: "Dış Cephe & Boya", value: "dis-cephe" },
          { title: "Peyzaj", value: "peyzaj" },
        ],
      },
    },
    {
      name: "description",
      title: "Proje Detayı",
      type: "text",
    },
    {
      name: "beforeImage",
      title: "Öncesi (Before) Fotoğrafı",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "afterImage",
      title: "Sonrası (After) Fotoğrafı",
      type: "image",
      options: { hotspot: true },
    },
  ],
};
