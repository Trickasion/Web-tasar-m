import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import ProjectGallery from "../components/ProjectGallery";

export default function Home() {
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!textRef.current) return;
    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
        immediateRender: false,
      }
    );
  });

  const services = [
    {
      title: "Anahtar Teslim Tadilat",
      desc: "Eskiye veda, hayallerinize merhaba. Yıkımdan son dokunuşa süreci biz yönetiyoruz.",
    },
    {
      title: "İç Mimari & Dekorasyon",
      desc: "Estetik ve işlevselliğin kusursuz uyumu ile yaşam alanlarınıza değer katıyoruz.",
    },
    {
      title: "Dış Cephe & Boya",
      desc: "Yapılarınızı sadece korumakla kalmıyor, onlara yepyeni bir kimlik kazandırıyoruz.",
    },
    {
      title: "Peyzaj Çözümleri",
      desc: "İç mekanlardaki mükemmeliyeti dışarıya da taşıyor, huzurlu alanlar yaratıyoruz.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 scroll-smooth">
      {/* 1. HERO BÖLÜMÜ */}
      <section className="relative h-screen flex items-center justify-center bg-[#0B1E40] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-[url('/proje-sonrasi.png')] bg-cover bg-center mix-blend-overlay"
          aria-hidden
        />

        <div className="z-10 text-center px-4 flex flex-col items-center">
          <div className="mb-8 w-32 h-32 relative rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
            <img
              src="/logo.png"
              alt="FKB Dekorasyon Logo"
              className="w-full h-full object-cover"
              width={128}
              height={128}
            />
          </div>

          <h1
            ref={textRef}
            className="text-5xl md:text-7xl font-bold font-serif mb-6 text-red-600 tracking-tight"
          >
            İzmir'de 25 Yıllık Güven.
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-300 max-w-3xl mx-auto mb-8">
            2000 yılından bugüne, Ege Bölgesi'nde estetik, sağlam ve modern yaşam alanları
            inşa eden güvenilir çözüm ortağınız.
          </p>
          <a
            href="#projeler"
            className="inline-block px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-white hover:text-[#0B1E40] transition-colors duration-300 shadow-lg hover:shadow-red-600/50"
          >
            Projelerimizi Keşfedin
          </a>
        </div>
      </section>

      {/* 2. HAKKIMIZDA & DEĞERLERİMİZ */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-serif text-[#0B1E40] mb-4">
            Zamanın Ötesinde, Güvenin Temelinde
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Küçük bir tadilattan devasa anahtar teslim projelere kadar her işimizde ilk günkü
            heyecanımızı, çeyrek asırlık tecrübemizle harmanlıyoruz. Biz sadece tuğlaları
            üst üste koymuyor; içinde hayat bulacak anılar için güvenli yaşam alanları
            inşa ediyoruz.
          </p>
        </div>
      </section>

      {/* 3. HİZMETLERİMİZ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-serif text-center text-[#0B1E40] mb-12">
            Uzmanlık Alanlarımız
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer bg-slate-50 hover:bg-white"
              >
                <div className="w-12 h-12 bg-[#0B1E40]/5 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                  <span className="text-[#0B1E40] group-hover:text-white font-bold text-xl">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[#0B1E40]">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ÖNCESİ/SONRASI */}
      <section id="projeler" className="py-24 px-4 bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-serif text-[#0B1E40] mb-4">FKB Dokunuşu</h2>
          <p className="text-lg text-gray-600">Sürükleyerek değişimi kendi gözlerinizle görün.</p>
        </div>
        <BeforeAfterSlider />
      </section>

      {/* 5. PROJE GALERİSİ */}
      <section id="galeri" className="py-24 px-4 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-serif text-[#0B1E40] mb-4">Mekanlardan Kareler</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tadilat, iç mimari, peyzaj ve çalışma alanlarından örnekler.
          </p>
        </div>
        <ProjectGallery />
      </section>

      {/* 6. İLETİŞİM */}
      <section id="iletisim" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold font-serif text-[#0B1E40] mb-6">
                Yeni Projeniz İçin
                <br />
                <span className="text-red-600">İlk Adımı Atın.</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                İzmir ve Ege Bölgesi'ndeki tadilat, mimari ve inşaat projeleriniz için
                yanınızdayız. Ofisimize kahve içmeye bekleriz.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-red-600 text-xl">
                    📍
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1E40]">Adres</h4>
                    <p className="text-gray-600">Doğanlar, 1614. Sk. No:4, 35050 Bornova/İzmir</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-red-600 text-xl">
                    📞
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1E40]">Telefon</h4>
                    <a
                      href="tel:+905013294316"
                      className="text-gray-600 hover:text-red-600 transition"
                    >
                      0501 329 43 16
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-red-600 text-xl">
                    ✉️
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0B1E40]">E-posta</h4>
                    <a
                      href="mailto:bilgi@fkbdekorasyon.com.tr"
                      className="text-gray-600 hover:text-red-600 transition"
                    >
                      bilgi@fkbdekorasyon.com.tr
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-gray-100 shadow-lg">
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-red-600 bg-white"
                    autoComplete="name"
                  />
                  <input
                    type="tel"
                    placeholder="Telefon Numaranız"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-red-600 bg-white"
                    autoComplete="tel"
                  />
                </div>
                <textarea
                  rows={4}
                  placeholder="Projenizden kısaca bahsedin..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-red-600 bg-white"
                />
                <button
                  type="submit"
                  className="w-full bg-[#0B1E40] text-white font-semibold py-4 rounded-lg hover:bg-red-600 transition-colors duration-300"
                >
                  Mesaj Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-[#0B1E40] text-gray-300 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              <span className="text-red-600">FKB</span> DEKORASYON
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed pr-4">
              Estetik, sağlam ve modern yaşam alanları inşa eden güvenilir çözüm ortağınız.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hızlı Erişim</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projeler" className="hover:text-red-500 transition-colors">
                  Projelerimiz
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-red-500 transition-colors">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-red-500 transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Çalışma Saatleri</h3>
            <p className="text-sm text-gray-400">
              Pazartesi - Cumartesi: 09:00 - 18:30
              <br />
              Pazar: Kapalı
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} FKB Dekorasyon Tadilat Mimarlık İnşaat. Tüm
          Hakları Saklıdır.
        </div>
      </footer>
    </main>
  );
}
