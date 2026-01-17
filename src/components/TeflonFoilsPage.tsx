import { ArrowLeft, Mail, Phone, MapPin, Layers } from 'lucide-react';
import { PageState } from '../App';

interface TeflonFoilsPageProps {
  onNavigate: (page: PageState) => void;
  onNavigateHome: () => void;
}

export function TeflonFoilsPage({ onNavigate, onNavigateHome }: TeflonFoilsPageProps) {
  const teflonProducts = [
    { 
      id: 'folie', 
      title: 'Folie', 
      description: 'Folie teflonowe PTFE w różnych grubościach',
      gradient: 'from-emerald-500 to-teal-600'
    },
    { 
      id: 'docinki', 
      title: 'Docinki', 
      description: 'Docinki folii teflonowych na wymiar',
      gradient: 'from-teal-500 to-cyan-600'
    },
    { 
      id: 'pasy', 
      title: 'Pasy', 
      description: 'Pasy teflonowe do zastosowań przemysłowych',
      gradient: 'from-cyan-500 to-blue-600'
    },
    { 
      id: 'taśmy-strefowe', 
      title: 'Taśmy Strefowe', 
      description: 'Specjalistyczne taśmy do aplikacji strefowych',
      gradient: 'from-blue-500 to-indigo-600'
    },
    { 
      id: 'taśmy-nitto', 
      title: 'Taśmy Nitto', 
      description: 'Wysokiej jakości taśmy marki Nitto',
      gradient: 'from-indigo-500 to-purple-600'
    },
    { 
      id: 'kanthal', 
      title: 'Kanthal', 
      description: 'Druty oporowe i elementy grzejne',
      gradient: 'from-purple-500 to-pink-600'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button 
                onClick={onNavigateHome}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">Folie Teflonowe</h1>
            </div>
          </div>
        </div>
      </header>

      {/* O Nas Section */}
      <section id="o-nas" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">O Nas</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 mb-4">
              Jesteśmy specjalistą w dziedzinie folii teflonowych i produktów przemysłowych. 
              Oferujemy szeroki asortyment wysokiej jakości materiałów PTFE.
            </p>
            <p className="text-lg text-gray-600">
              Nasze produkty znajdują zastosowanie w przemyśle spożywczym, chemicznym, 
              tekstylnym oraz wielu innych branżach. Gwarantujemy profesjonalne doradztwo 
              i szybką realizację zamówień.
            </p>
          </div>
        </div>
      </section>

      {/* Oferta Section */}
      <section id="oferta" className="py-16 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Nasza Oferta</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Kompleksowa gama produktów teflonowych dla przemysłu
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teflonProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onNavigate({ 
                  type: 'detail', 
                  category: 'teflon', 
                  subcategory: product.id 
                })}
                className="group relative bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="p-6 relative">
                  <div className={`bg-gradient-to-br ${product.gradient} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Layers className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-emerald-900 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center text-emerald-700 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Zobacz szczegóły</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt Section */}
      <section id="kontakt" className="py-16 bg-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Kontakt</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-emerald-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Telefon</h3>
              <p className="text-emerald-200">+48 987 654 321</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-emerald-200">kontakt@folie-teflon.pl</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Adres</h3>
              <p className="text-emerald-200">ul. Przemysłowa 45<br />00-000 Warszawa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}