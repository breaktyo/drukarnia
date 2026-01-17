import { ArrowRight } from 'lucide-react';
import { PageState } from '../App';

interface HomePageProps {
  onNavigate: (page: PageState) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="h-screen flex flex-col md:flex-row">
      {/* Drukarnia Section */}
      <div 
        className="group relative flex-1 overflow-hidden cursor-pointer transition-all duration-500 hover:flex-[1.5]"
        onClick={() => onNavigate({ type: 'printing' })}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1763951156339-8176306db936?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmludGluZyUyMHByZXNzJTIwdGV4dGlsZXxlbnwxfHx8fDE3Njg2NjU4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-indigo-800/70 to-purple-900/80 group-hover:from-indigo-900/70 group-hover:via-indigo-800/60 group-hover:to-purple-900/70 transition-all duration-500" />
        
        <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 transform group-hover:scale-110 transition-transform duration-500">
            Drukarnia
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 text-center max-w-md">
            Nadruki na odzieży i gadżetach reklamowych
          </p>
          <div className="flex items-center gap-2 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span>Dowiedz się więcej</span>
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </div>

      {/* Folie Teflonowe Section */}
      <div 
        className="group relative flex-1 overflow-hidden cursor-pointer transition-all duration-500 hover:flex-[1.5]"
        onClick={() => onNavigate({ type: 'teflon' })}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1720036236694-d0a231c52563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWZsb24lMjBwdGZlJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3Njg2NjU4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-emerald-800/70 to-emerald-900/80 group-hover:from-emerald-900/70 group-hover:via-emerald-800/60 group-hover:to-emerald-900/70 transition-all duration-500" />
        
        <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 transform group-hover:scale-110 transition-transform duration-500">
            Folie Teflonowe
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 text-center max-w-md">
            Profesjonalne rozwiązania przemysłowe
          </p>
          <div className="flex items-center gap-2 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span>Dowiedz się więcej</span>
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </div>
    </div>
  );
}