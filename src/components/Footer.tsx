export default function Footer() {
  return (
    <footer className="bg-[#050f24] text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            <span className="text-red-500">FKB</span> DEKORASYON
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed pr-4">
            2000 yılından bugüne, İzmir ve Ege Bölgesi'nde estetik, sağlam ve modern
            yaşam alanları inşa eden güvenilir çözüm ortağınız.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Hızlı Menü</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#projeler" className="hover:text-red-500 transition-colors">
                Projelerimiz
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
          <p className="text-sm text-gray-400 mb-4">
            Pazartesi - Cumartesi: 09:00 - 18:30
            <br />
            Pazar: Kapalı
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <span className="text-white text-sm">IG</span>
            </a>
            <a
              href="https://wa.me/905013294316"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-500 transition-colors"
            >
              <span className="text-white text-sm">WA</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} FKB Dekorasyon Tadilat Mimarlık İnşaat. Tüm
        Hakları Saklıdır.
      </div>
    </footer>
  );
}
