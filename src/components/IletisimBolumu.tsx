export default function IletisimBolumu() {
  return (
    <section id="iletisim" className="py-20 bg-gray-50 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-serif text-[#0B1E40]">
            Yeni Projeniz İçin İlk Adımı Atın.
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            İzmir ve Ege Bölgesi'ndeki tadilat, mimari ve inşaat projeleriniz için 25
            yıllık tecrübemizle yanınızdayız.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-b-2 border-gray-200 focus:border-[#0B1E40] focus:ring-0 transition-colors bg-transparent py-2"
                    placeholder="Ahmet Yılmaz"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Telefon</label>
                  <input
                    type="tel"
                    className="mt-1 block w-full border-b-2 border-gray-200 focus:border-[#0B1E40] focus:ring-0 transition-colors bg-transparent py-2"
                    placeholder="05XX XXX XX XX"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mesajınız / Proje Detayı
                </label>
                <textarea
                  rows={4}
                  className="mt-1 block w-full border-b-2 border-gray-200 focus:border-[#0B1E40] focus:ring-0 transition-colors bg-transparent py-2"
                  placeholder="Hayalimdeki ev yenileme projesi için..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0B1E40] text-white py-3 rounded-lg hover:bg-red-600 transition-colors duration-300 font-semibold tracking-wide"
              >
                Gönder
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center space-y-8 bg-[#0B1E40] text-white p-8 rounded-2xl shadow-lg">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-red-500">Bize Ulaşın</h3>
              <p className="flex items-start space-x-3 text-gray-300">
                <span className="text-red-500 mt-1">📍</span>
                <span>
                  Doğanlar, 1614. Sk. No:4,
                  <br /> 35050 Bornova/İzmir, Türkiye
                </span>
              </p>
            </div>
            <div className="flex flex-col space-y-3">
              <a
                href="tel:+905013294316"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <span className="text-red-500">📞</span>
                <span className="text-lg">0501 329 43 16</span>
              </a>
              <a
                href="mailto:bilgi@fkbdekorasyon.com.tr"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
              >
                <span className="text-red-500">✉️</span>
                <span>bilgi@fkbdekorasyon.com.tr</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
