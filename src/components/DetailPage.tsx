import { ArrowLeft } from 'lucide-react';

interface DetailPageProps {
  category: string;
  subcategory: string;
  onNavigateHome: () => void;
  onBack: () => void;
}

export function DetailPage({ category, subcategory, onNavigateHome, onBack }: DetailPageProps) {
  const getContent = () => {
    // Drukarnia - Nadruki na odzieży
    if (category === 'printing-clothing') {
      if (subcategory === 'rodzaje-nadruków') {
        return {
          title: 'Rodzaje Nadruków',
          color: 'indigo',
          sections: [
            {
              heading: 'Sitodruk',
              content: 'Technologia sitodruku to klasyczna i najbardziej popularna metoda nadruku na tekstyliach. Charakteryzuje się wysoką trwałością i intensywnością kolorów. Idealna dla większych nakładów, gdzie koszty produkcji są niższe przy większej ilości sztuk.',
              features: ['Wysoka trwałość i odporność na pranie', 'Intensywne, żywe kolory', 'Opłacalny przy większych nakładach (od 20 szt.)', 'Nadaje się na różne materiały - bawełna, poliester, mieszanki', 'Możliwość druku specjalnymi farbami (fluorescencyjne, metaliczne)']
            },
            {
              heading: 'DTG (Direct to Garment)',
              content: 'Druk bezpośredni na odzieży - nowoczesna technologia wykorzystująca specjalistyczne drukarki. To idealne rozwiązanie dla pełnokolorowych, skomplikowanych projektów oraz małych nakładów, nawet pojedynczych sztuk.',
              features: ['Fotorealistyczna jakość druku', 'Brak limitów kolorów - pełne spektrum CMYK', 'Idealny dla małych zamówień i próbek', 'Szybka realizacja - możliwość druku tego samego dnia', 'Świetnie oddaje gradienty i zdjęcia']
            },
            {
              heading: 'Transfer',
              content: 'Nadruk transferowy polega na przenoszeniu obrazu z folii na materiał pod wpływem wysokiej temperatury i ciśnienia. Ta metoda oferuje doskonałą szczegółowość i elastyczność nadruku.',
              features: ['Doskonała szczegółowość i ostrość', 'Szerokie możliwości graficzne', 'Nadaje się doskonale na ciemne materiały', 'Elastyczny nadruk - nie pęka przy rozciąganiu', 'Możliwość personalizacji pojedynczych sztuk']
            },
            {
              heading: 'Sublimacja',
              content: 'Technika sublimacji termicznej polega na przenikaniu farby w strukturę tkaniny. Dzięki temu nadruk staje się integralną częścią materiału. Wymaga jasnych tkanin syntetycznych (poliester).',
              features: ['Trwałość porównywalna z tkaniną - nadruk nie spłowieje', 'Nie odczuwalna na dotyku - bez \"patchu\"', 'Pełna paleta kolorów i gradientów', 'Tylko na jasne syntetyki (głównie poliester)', 'Idealna do odzieży sportowej i technicznej']
            }
          ]
        };
      } else if (subcategory === 'przykładowe-nadruki') {
        return {
          title: 'Przykładowe Nadruki',
          color: 'indigo',
          sections: [
            {
              heading: 'Nasze Realizacje',
              content: 'Zobacz przykłady naszych projektów wykonanych dla różnych klientów - od małych firm po duże korporacje. Każdy projekt traktujemy indywidualnie, dbając o najwyższą jakość wykonania.',
              features: ['Nadruki firmowe - logo, branding korporacyjny', 'Projekty eventowe - konferencje, targi, festiwale', 'Odzież sportowa - drużyny, kluby, eventy sportowe', 'Gadżety reklamowe - kampanie marketingowe', 'Projekty specjalne - edycje limitowane, kolekcje']
            },
            {
              heading: 'Portfolio',
              content: 'Przez lata zrealizowaliśmy setki projektów dla firm z różnych branż. Nasze doświadczenie obejmuje zarówno małe zamówienia indywidualne, jak i duże projekty korporacyjne liczące tysiące sztuk.',
              features: ['Małe nakłady - od 1 sztuki', 'Duże zamówienia - nawet kilka tysięcy sztuk', 'Projekty indywidualne i personalizowane', 'Zamówienia korporacyjne B2B', 'Eventy, konferencje i targi branżowe']
            }
          ]
        };
      } else if (subcategory === 'na-czym-drukujemy') {
        return {
          title: 'Na Czym Drukujemy',
          color: 'indigo',
          sections: [
            {
              heading: 'Rodzaje Materiałów',
              content: 'Drukujemy na różnorodnych materiałach - od naturalnej bawełny po nowoczesne tkaniny techniczne. Dobieramy odpowiednią technologię druku do rodzaju materiału, aby zapewnić najlepszą jakość i trwałość.',
              features: ['Bawełna 100% - klasyczna, naturalna, oddychająca', 'Poliester - trwały, szybkoschnący, nie gniecie się', 'Mieszanki bawełna-poliester - łączą zalety obu materiałów', 'Tkaniny techniczne - dla odzieży sportowej i outdoor', 'Materiały specjalne - ekologiczne, bambusowe, recyklingowe']
            },
            {
              heading: 'Typy Odzieży',
              content: 'Oferujemy nadruki na pełnej gamie produktów tekstylnych. Bez względu na rodzaj odzieży, zagwarantujemy profesjonalne wykonanie i trwałość nadruku.',
              features: ['T-shirty - klasyczne, premium, oversize', 'Bluzy i hoodie - z kapturem, bez kaptura, rozpinane', 'Koszulki polo - eleganckie, biznesowe', 'Kurtki i kamizelki - softshell, puchowe, przeciwdeszczowe', 'Czapki i akcesoria - czapki z daszkiem, wełniane, opaski']
            }
          ]
        };
      }
    }

    // Drukarnia - Gadżety reklamowe
    if (category === 'printing-gadgets') {
      const gadgetDetails: Record<string, any> = {
        'torby-bawełniane': {
          title: 'Torby Bawełniane',
          color: 'indigo',
          sections: [
            {
              heading: 'Ekologiczne Rozwiązanie',
              content: 'Torby bawełniane to idealna alternatywa dla plastikowych toreb. Wykonane z naturalnej bawełny, są trwałe, wielokrotnego użytku i w pełni ekologiczne. Doskonały gadżet reklamowy, który służy przez lata.',
              features: ['100% bawełna naturalna - ekologiczna i biodegradowalna', 'Różne rozmiary - od małych sasetek po duże torby na zakupy', 'Szeroka paleta kolorów - naturalne, czarne, kolorowe', 'Nadruk 1-4 kolory - logo, grafika, hasło firmowe', 'Mocne, wzmocnione uchwyty - wytrzymałe na ciężar', 'Gramatura 140-180g/m² - solidne wykonanie']
            },
            {
              heading: 'Zastosowanie',
              content: 'Torby bawełniane to doskonały gadżet reklamowy, który łączy w sobie użyteczność z promocją marki. Klienci chętnie korzystają z praktycznych toreb, zapewniając Twojej firmie długotrwałą widoczność.',
              features: ['Duża powierzchnia druku - maksymalna widoczność logo', 'Praktyczny prezent dla klientów i partnerów', 'Długi okres użytkowania - torba służy latami', 'Wysoka widoczność marki - torba używana codziennie', 'Idealne na targi, konferencje, eventy promocyjne']
            }
          ]
        },
        'kubki': {
          title: 'Kubki z Nadrukiem',
          color: 'indigo',
          sections: [
            {
              heading: 'Personalizowane Kubki',
              content: 'Oferujemy kubki ceramiczne i termiczne z pełnokolorowym, trwałym nadrukiem. Kubki to klasyczny gadżet reklamowy, który codziennie przypomina o Twojej marce podczas porannej kawy.',
              features: ['Ceramika wysokiej jakości - biała, gładka powierzchnia', 'Nadruk odporny na zmywanie - nawet w zmywarce', 'Możliwość nadruku dookoła - pełne logo 360°', 'Pojemność 300ml lub 330ml - standardowa wielkość', 'Pakowanie indywidualne - bezpieczny transport', 'Sublimacja lub nadruk ceramiczny - trwałe kolory']
            },
            {
              heading: 'Rodzaje Kubków',
              content: 'W naszej ofercie znajdziesz różne typy kubków dostosowane do potrzeb. Od klasycznych ceramicznych po nowoczesne kubki termiczne - każdy znajdzie coś dla siebie.',
              features: ['Kubki klasyczne 300ml - standardowe, białe ceramiczne', 'Kubki termiczne - ze stali nierdzewnej, trzymają ciepło', 'Kubki latte - większe, do kawy z mlekiem', 'Kubki magiczne - zmieniają kolor po zalaniu gorącym płynem', 'Kubki z logo firmowym - spersonalizowane dla pracowników']
            }
          ]
        },
        'poduszki': {
          title: 'Poduszki (Poszewki)',
          color: 'indigo',
          sections: [
            {
              heading: 'Poszewki na Poduszki',
              content: 'Personalizowane poszewki na poduszki to oryginalny pomysł na prezent lub element wystroju. Nadruk wykonujemy metodą sublimacji, zapewniając żywe kolory i trwałość przez lata.',
              features: ['Wymiary standardowe - 40x40cm, 50x50cm, 40x60cm', 'Nadruk pełnokolorowy - zdjęcia, grafiki, wzory', 'Tkanina wysokiej jakości - miękka, przyjemna w dotyku', 'Zamek błyskawiczny - ukryty, wygodny', 'Sublimacja - nadruk odporny na pranie', 'Możliwość druku dwustronnego']
            },
            {
              heading: 'Zastosowanie',
              content: 'Poszewki z nadrukiem sprawdzają się jako prezent osobisty, element wystroju wnętrz lub gadżet reklamowy. Idealne dla hoteli, restauracji, firm z branży lifestyle.',
              features: ['Prezent na każdą okazję - urodziny, rocznice', 'Dekoracja wnętrz - unikalne akcenty w domu', 'Gadżety hotelowe - spersonalizowane dla gości', 'Kampanie marketingowe - kreatywny przekaz marki']
            }
          ]
        },
        'długopisy': {
          title: 'Długopisy z Grawerem',
          color: 'indigo',
          sections: [
            {
              heading: 'Eleganckie Długopisy',
              content: 'Długopisy metalowe z precyzyjnym grawerem laserowym to idealny prezent biznesowy. Eleganckie, trwałe i użyteczne - doskonale reprezentują profesjonalizm Twojej firmy.',
              features: ['Metalowa obudowa - aluminium lub mosiądz', 'Precyzyjny grawer laserowy - trwały, czytelny', 'Eleganckie opakowanie - pudełko prezentowe', 'Różne kolory wykończenia - srebrny, złoty, czarny, niebieski', 'Wkład wymienny - długopis służy latami', 'Możliwość personalizacji - imię, nazwisko, data']
            },
            {
              heading: 'Zastosowanie',
              content: 'Długopisy z grawerem to prestiżowy gadżet biznesowy, idealny dla klientów VIP, partnerów biznesowych i pracowników. Symbol profesjonalizmu i dbałości o szczegóły.',
              features: ['Prezenty dla klientów VIP', 'Upominki dla partnerów biznesowych', 'Nagrody i wyróżnienia dla pracowników', 'Konferencje i spotkania biznesowe', 'Jubileusze i rocznice firmowe']
            }
          ]
        },
        'inne-gadżety': {
          title: 'Inne Gadżety Reklamowe',
          color: 'indigo',
          sections: [
            {
              heading: 'Szeroka Oferta',
              content: 'Oprócz najpopularniejszych gadżetów oferujemy szeroką gamę innych produktów promocyjnych. Każdy gadżet można spersonalizować według indywidualnych potrzeb klienta.',
              features: ['Breloki - metalowe, drewniane, akrylowe, skórzane', 'Smycze - z nadrukiem, z zatrzaskiem bezpieczeństwa', 'Magnesy - na lodówkę, wizytówki magnetyczne', 'Pendrive\'y z logo - pojemność 4GB-64GB', 'Notatniki - w twardej oprawie, z logo', 'Kalendarze - ścienne, biurkowe, książkowe', 'Powerbanki - z grawerem lub nadrukiem', 'Parasole - automatyczne, z logo na czaszy']
            },
            {
              heading: 'Indywidualne Podejście',
              content: 'Jeśli szukasz konkretnego gadżetu, który nie znajduje się w naszej standardowej ofercie, skontaktuj się z nami. Pomożemy dobrać idealne rozwiązanie dla Twojej firmy.',
              features: ['Doradztwo w doborze gadżetów', 'Przygotowanie wizualizacji przed produkcją', 'Możliwość zamówienia próbek', 'Kompleksowa obsługa dużych zamówień', 'Terminowa realizacja']
            }
          ]
        }
      };
      return gadgetDetails[subcategory];
    }

    // Drukarnia - Odzież bez nadruku
    if (category === 'clothing-plain') {
      const clothingDetails: Record<string, any> = {
        'tshirty': {
          title: 'T-shirty',
          color: 'indigo',
          sections: [
            {
              heading: 'Wysokiej Jakości Koszulki',
              content: 'Oferujemy szeroką gamę t-shirtów w różnych kolorach, rozmiarach i gramatrach. Współpracujemy tylko z renomowanymi producentami, gwarantując wysoką jakość i wygodę noszenia.',
              features: ['100% bawełna lub mieszanki bawełna-poliester', 'Gramatura 145-190g/m² - od lekkich do premium', 'Rozmiary XS-5XL - pełna gama rozmiarów', 'Bogata paleta kolorów - ponad 30 kolorów', 'Krój klasyczny i slim fit', 'Dekolt okrągły lub V']
            },
            {
              heading: 'Marki',
              content: 'Współpracujemy z renomowanymi producentami odzieży, znanymi z wysokiej jakości produktów i etycznej produkcji.',
              features: ['Fruit of the Loom - klasyka w dobrej cenie', 'Gildan - szeroka gama, dobre stosunku jakości do ceny', 'B&C Collection - premium, europejska jakość', 'JHK - modne kroje, świetne dopasowanie', 'Wszystkie produkty certyfikowane (Oeko-Tex)']
            }
          ]
        },
        'polo': {
          title: 'Koszulki Polo',
          color: 'indigo',
          sections: [
            {
              heading: 'Eleganckie Polo',
              content: 'Koszulki polo to idealne rozwiązanie dla firm, które cenią elegancki wygląd. Świetnie sprawdzają się jako jednolite uniformy dla zespołu lub eleganckie gadżety firmowe.',
              features: ['Bawełna i pique - oddychająca, przyjemna tkanina', 'Rozmiary XS-5XL - dopasowane do każdej sylwetki', 'Różne kolory - klasyczne i nowoczesne', 'Guziki dopasowane kolorystycznie', 'Gramatura 180-220g/m² - solidne wykonanie', 'Ściągacze przy rękawach i dole - zachowują kształt']
            },
            {
              heading: 'Zastosowanie',
              content: 'Koszulki polo to uniwersalny wybór dla firm z różnych branż - od gastronomii po korporacje.',
              features: ['Uniformy dla pracowników recepcji', 'Odzież dla personelu gastronomii', 'Stroje dla zespołów sprzedażowych', 'Eleganckie gadżety firmowe', 'Odzież dla drużyn golfowych']
            }
          ]
        },
        'bluzy': {
          title: 'Bluzy',
          color: 'indigo',
          sections: [
            {
              heading: 'Bluzy i Hoodie',
              content: 'Ciepłe i wygodne bluzy na każdą porę roku. Oferujemy bluzy z kapturem (hoodie) oraz bez, w różnych kolorach i rozmiarach. Idealne jako odzież firmowa lub gadżety promocyjne.',
              features: ['Bluzy z kapturem i bez - różne style', 'Gramatura 280-350g/m² - ciepłe i solidne', 'Ściągacze przy rękawach - dobrze leżą', 'Wewnętrzna strona miękka i przyjemna - często frotte', 'Kieszeń kangurka (w hoodie) - praktyczna', 'Rozmiary XS-5XL - dla każdego']
            },
            {
              heading: 'Rodzaje Bluz',
              content: 'W naszej ofercie znajdziesz różne typy bluz dostosowane do potrzeb - od klasycznych po rozpinane.',
              features: ['Hoodie z kapturem - najpopularniejszy typ', 'Bluzy bez kaptura - klasyczny crewneck', 'Bluzy rozpinane - z suwakiem na całej długości', 'Bluzy z kapturem i zamkiem - połączenie funkcjonalności', 'Dostępne w bawełnie i mieszankach']
            }
          ]
        }
      };
      return clothingDetails[subcategory];
    }

    // Folie teflonowe
    if (category === 'teflon') {
      const teflonDetails: Record<string, any> = {
        'folie': {
          title: 'Folie Teflonowe',
          color: 'emerald',
          sections: [
            {
              heading: 'Folie PTFE',
              content: 'Wysokiej jakości folie teflonowe (PTFE - politetrafluoroetylen) w różnych grubościach i wymiarach. Materiał o wyjątkowych właściwościach - odporny chemicznie, termicznie i mechanicznie.',
              features: ['Grubość od 0.05mm do 5mm - pełna gama', 'Szerokość do 1500mm - arkusze lub rolki', 'Temperatura pracy -200°C do +260°C - ekstremalna odporność', 'Odporność chemiczna - na kwasy, zasady, rozpuszczalniki', 'Współczynnik tarcia - jeden z najniższych wśród tworzyw', 'Właściwości antyprzylepne - food grade']
            },
            {
              heading: 'Zastosowanie',
              content: 'Folie teflonowe znajdują szerokie zastosowanie w różnych gałęziach przemysłu dzięki swoim unikalnym właściwościom.',
              features: ['Uszczelnienia - dla pomp, zaworów, flanszy', 'Izolacje - elektryczne i termiczne', 'Powłoki antyprzylepne - przemysł spożywczy', 'Przemysł spożywczy - kontakt z żywnością (FDA)', 'Przemysł chemiczny - odporność na chemikalia', 'Przemysł farmaceutyczny - czystość i higiena']
            }
          ]
        },
        'docinki': {
          title: 'Docinki Folii',
          color: 'emerald',
          sections: [
            {
              heading: 'Docinanie na Wymiar',
              content: 'Oferujemy precyzyjne docinanie folii teflonowych według specyfikacji klienta. Dzięki nowoczesnym urządzeniom tnącym gwarantujemy wysoką dokładność i powtarzalność wymiarów.',
              features: ['Dokładność cięcia ±0.5mm - precyzyjne wykonanie', 'Dowolne wymiary - prostokąty, kwadraty, pasy', 'Szybka realizacja - często tego samego dnia', 'Docinki z różnych grubości - 0.05mm do 5mm', 'Możliwość cięcia na gotowe uszczelki', 'Cięcie laserowe dla skomplikowanych kształtów']
            },
            {
              heading: 'Korzyści',
              content: 'Docinki na wymiar pozwalają zaoszczędzić czas i pieniądze - otrzymujesz dokładnie to, czego potrzebujesz, bez konieczności kupowania całych arkuszy.',
              features: ['Brak odpadów materiału', 'Oszczędność czasu - gotowe do użycia', 'Niższe koszty - płacisz za to, czego potrzebujesz', 'Wysoka powtarzalność - seria identycznych elementów']
            }
          ]
        },
        'pasy': {
          title: 'Pasy Teflonowe',
          color: 'emerald',
          sections: [
            {
              heading: 'Pasy PTFE',
              content: 'Pasy teflonowe do zastosowań przemysłowych w różnych konfiguracjach. Wykorzystywane w przenośnikach, maszynach pakujących i innych aplikacjach wymagających odporności termicznej i chemicznej.',
              features: ['Różne szerokości - od 50mm do 3000mm', 'Łączenie bez szwu - endless belt', 'Wysoka wytrzymałość - армированные siatką szklaną', 'Temperatura do 260°C - długotrwała praca', 'Antyprzylepne - idealne dla przemysłu spożywczego', 'Perforowane lub pełne - według potrzeb']
            },
            {
              heading: 'Zastosowanie',
              content: 'Pasy teflonowe znajdują zastosowanie w wielu branżach przemysłowych, gdzie wymagana jest odporność termiczna i chemiczna.',
              features: ['Przenośniki w przemyśle spożywczym', 'Maszyny pakujące - zgrzewanie, pakowanie', 'Suszarnie - tekstylia, papier, drewno', 'Laminowanie - folie, tkaniny', 'Druk - offset, sitodruk']
            }
          ]
        },
        'taśmy-strefowe': {
          title: 'Taśmy Strefowe',
          color: 'emerald',
          sections: [
            {
              heading: 'Specjalistyczne Taśmy',
              content: 'Taśmy strefowe to zaawansowane rozwiązanie do aplikacji wymagających precyzyjnego działania w określonych strefach. Wykorzystywane w procesach technologicznych wymagających kontroli temperatury.',
              features: ['Różne konfiguracje stref - dostosowane do procesu', 'Wysoka temperatura pracy - do 260°C', 'Odporność mechaniczna - армирование', 'Długa żywotność - tysiące godzin pracy', 'Możliwość naprawy i regeneracji', 'Precyzyjna kontrola temperatury w strefach']
            },
            {
              heading: 'Zastosowanie',
              content: 'Taśmy strefowe są niezbędne w zaawansowanych procesach przemysłowych wymagających precyzyjnej kontroli warunków w różnych strefach.',
              features: ['Linie produkcyjne - wielostrefowe procesy', 'Przemysł elektroniczny - lutowanie, montaż SMD', 'Produkcja kompozytów - kontrola temperatury', 'Procesy laminowania - precyzyjne nagrzewanie']
            }
          ]
        },
        'taśmy-nitto': {
          title: 'Taśmy Nitto',
          color: 'emerald',
          sections: [
            {
              heading: 'Produkty Nitto',
              content: 'Jesteśmy autoryzowanym dystrybutorem taśm marki Nitto - japońskiego producenta światowej klasy rozwiązań przemysłowych. Gwarantujemy oryginalne produkty i pełne wsparcie techniczne.',
              features: ['Oryginalne produkty Nitto - certyfikowane', 'Szerokie zastosowanie - od przemysłu po elektronikę', 'Wysoka jakość japońska - sprawdzona przez lata', 'Certyfikowane produkty - zgodność z normami', 'Wsparcie techniczne - doradztwo w doborze', 'Stała dostępność - magazyn w Polsce']
            },
            {
              heading: 'Rodzaje Taśm',
              content: 'W ofercie pełna gama taśm Nitto - od teflonowych przez klejące po specjalistyczne.',
              features: ['Taśmy teflonowe - seria 900, 973UL', 'Taśmy klejące - dwustronne, jednostronne', 'Taśmy izolacyjne - elektroizolacyjne', 'Taśmy przemysłowe - do maskowania, zabezpieczania', 'Taśmy do elektroniki - przewodzące, ekranujące', 'Taśmy medyczne - hypoalergiczne, oddychające']
            }
          ]
        },
        'kanthal': {
          title: 'Kanthal',
          color: 'emerald',
          sections: [
            {
              heading: 'Druty Oporowe',
              content: 'Kanthal to stop żelaza, chromu i glinu do elementów grzejnych i drutów oporowych. Charakteryzuje się wysoką temperaturą pracy i doskonałą odpornością na utlenianie.',
              features: ['Wysoka temperatura pracy - do 1400°C', 'Różne średnice - od 0.1mm do 10mm', 'Odporność na utlenianie - długa żywotność', 'Długa żywotność - tysiące cykli grzewczych', 'Stabilna rezystancja - w całym zakresie temperatur', 'Dostępny w drucie, taśmie, spirali']
            },
            {
              heading: 'Zastosowanie',
              content: 'Kanthal jest wykorzystywany w przemyśle grzewczym i elektrotechnice jako materiał do produkcji elementów grzejnych.',
              features: ['Piece przemysłowe - ceramiczne, hartownicze', 'Grzałki - do powietrza, cieczy', 'Elementy oporowe - rezystory mocy', 'Urządzenia grzewcze - suszarnie, nagrzewnice', 'Laboratorium - piece laboratoryjne', 'Elektronika - oporniki wysokotemperaturowe']
            }
          ]
        }
      };
      return teflonDetails[subcategory];
    }

    return null;
  };

  const content = getContent();

  if (!content) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Strona nie znaleziona</h2>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Powrót
          </button>
        </div>
      </div>
    );
  }

  const colorScheme = {
    indigo: {
      header: 'border-indigo-500',
      accent: 'text-indigo-700',
      button: 'bg-indigo-600 hover:bg-indigo-700',
      lightBg: 'bg-indigo-50'
    },
    emerald: {
      header: 'border-emerald-500',
      accent: 'text-emerald-700',
      button: 'bg-emerald-600 hover:bg-emerald-700',
      lightBg: 'bg-emerald-50'
    }
  };

  const colors = colorScheme[content.color as keyof typeof colorScheme];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button 
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">{content.title}</h1>
            </div>
            <button 
              onClick={onNavigateHome}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden md:block"
            >
              Strona główna
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {content.sections.map((section: any, index: number) => (
          <div key={index} className="mb-12">
            <div className={`border-l-4 ${colors.header} pl-6 mb-6`}>
              <h2 className={`text-3xl font-bold mb-3 ${colors.accent}`}>{section.heading}</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{section.content}</p>
            </div>
            
            {section.features && (
              <ul className="space-y-3 ml-6">
                {section.features.map((feature: string, featureIndex: number) => (
                  <li key={featureIndex} className="flex items-start gap-3 text-gray-700">
                    <span className="text-gray-400 mt-1.5">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* CTA Section */}
        <div className={`mt-16 ${colors.lightBg} rounded-lg p-8 text-center border border-gray-200`}>
          <h3 className="text-2xl font-bold mb-3 text-gray-900">Zainteresowany?</h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Skontaktuj się z nami, aby uzyskać więcej informacji i indywidualną wycenę.
          </p>
          <button 
            onClick={onBack}
            className={`${colors.button} text-white px-8 py-3 rounded-lg transition-colors font-medium`}
          >
            Wróć do oferty
          </button>
        </div>
      </div>
    </div>
  );
}
