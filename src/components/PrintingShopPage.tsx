import { ArrowLeft, Shirt, Gift, ShoppingBag, Mail, Phone, MapPin } from 'lucide-react';
import { PageState } from '../App';
import { ServiceCard } from './ServiceCard';

interface PrintingShopPageProps {
  onNavigate: (page: PageState) => void;
  onNavigateHome: () => void;
}

export function PrintingShopPage({ onNavigate, onNavigateHome }: PrintingShopPageProps) {
  const clothingPrintServices = [
    { 
      id: 'rodzaje-nadruków', 
      title: 'Rodzaje Nadruków', 
      description: 'Sitodruk, DTG, transfer, sublimacja i więcej',
      image: 'https://images.unsplash.com/photo-1676113421481-4eea8fe93948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
    },
    { 
      id: 'przykładowe-nadruki', 
      title: 'Przykładowe Nadruki', 
      description: 'Zobacz nasze realizacje',
      image: 'https://images.unsplash.com/photo-1676113421481-4eea8fe93948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
    },
    { 
      id: 'na-czym-drukujemy', 
      title: 'Na Czym Drukujemy', 
      description: 'Różnorodne materiały i tkaniny',
      image: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
    },
  ];

  const gadgetServices = [
    { 
      id: 'torby-bawełniane', 
      title: 'Torby Bawełniane', 
      description: 'Ekologiczne torby z nadrukiem',
      icon: ShoppingBag
    },
    { 
      id: 'kubki', 
      title: 'Kubki', 
      description: 'Kubki z personalizowanym nadrukiem',
      icon: Gift
    },
    { 
      id: 'poduszki', 
      title: 'Poduszki (Poszewki)', 
      description: 'Poszewki na poduszki z nadrukiem',
      icon: Gift
    },
    { 
      id: 'długopisy', 
      title: 'Długopisy z Grawerem', 
      description: 'Eleganckie długopisy z grawerowaniem',
      icon: Gift
    },
    { 
      id: 'inne-gadżety', 
      title: 'Inne', 
      description: 'Breloki, smycze, magnesy i więcej',
      icon: Gift
    },
  ];

  const clothingWithoutPrint = [
    { 
      id: 'tshirty', 
      title: 'T-shirty', 
      description: 'Wysokiej jakości koszulki bez nadruku',
      icon: Shirt
    },
    { 
      id: 'polo', 
      title: 'Koszulki Polo', 
      description: 'Eleganckie polo w różnych kolorach',
      icon: Shirt
    },
    { 
      id: 'bluzy', 
      title: 'Bluzy', 
      description: 'Ciepłe bluzy i hoodie',
      icon: Shirt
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
              <h1 className="text-2xl font-semibold text-gray-900">Drukarnia</h1>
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
              Jesteśmy profesjonalną drukarnią z wieloletnim doświadczeniem w branży. 
              Specjalizujemy się w nadrukach na odzieży oraz gadżetach reklamowych.
            </p>
            <p className="text-lg text-gray-600">
              Oferujemy wysoką jakość wykonania, konkurencyjne ceny oraz szybką realizację zamówień. 
              Współpracujemy zarówno z firmami, jak i klientami indywidualnymi.
            </p>
          </div>
        </div>
      </section>

      {/* Nadruki na Odzieży Section */}
      <section id="nadruki-odzież" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Nadruki na Odzieży</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Oferujemy kompleksową obsługę nadruków na różnorodnych typach odzieży
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clothingPrintServices.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                onClick={() => onNavigate({ 
                  type: 'detail', 
                  category: 'printing-clothing', 
                  subcategory: service.id 
                })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Nadruki na Gadżetach Section */}
      <section id="nadruki-gadżety" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Nadruki na Gadżetach Reklamowych</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Personalizowane gadżety reklamowe idealne dla Twojej firmy
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gadgetServices.map((service) => (
              <div
                key={service.id}
                onClick={() => onNavigate({ 
                  type: 'detail', 
                  category: 'printing-gadgets', 
                  subcategory: service.id 
                })}
                className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border border-blue-100"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-indigo-600 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-indigo-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Odzież bez Nadruku Section */}
      <section id="odzież-bez-nadruku" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Odzież bez Nadruku</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Wysokiej jakości odzież w konkurencyjnych cenach
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {clothingWithoutPrint.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate({ 
                  type: 'detail', 
                  category: 'clothing-plain', 
                  subcategory: item.id 
                })}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group text-center border border-gray-200"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600 transition-colors">
                  <item.icon className="w-8 h-8 text-blue-900 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt Section */}
      <section id="kontakt" className="py-16 bg-indigo-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Kontakt</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-indigo-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Telefon</h3>
              <p className="text-indigo-200">+48 123 456 789</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-indigo-200">kontakt@drukarnia.pl</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Adres</h3>
              <p className="text-indigo-200">ul. Przykładowa 123<br />00-000 Warszawa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}