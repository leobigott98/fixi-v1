import React, { useState } from 'react';
import { Card } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  MessageCircle, 
  Car, 
  User, 
  Settings, 
  Calendar,
  Wrench,
  ShoppingCart,
  Home,
  Filter,
  ArrowLeft,
  Send
} from 'lucide-react';

// Mock data
const mockMechanics = [
  {
    id: 1,
    name: "Carlos Mendoza",
    specialization: "Motor y Transmisión",
    location: "Caracas, Las Mercedes",
    rating: 4.8,
    reviews: 127,
    distance: "2.1 km",
    services: ["Diagnóstico", "Reparación Motor", "Cambio Aceite"],
    phone: "+58 412-123-4567",
    image: "/api/placeholder/80/80"
  },
  {
    id: 2,
    name: "María Rodríguez",
    specialization: "Frenos y Suspensión",
    location: "Caracas, Chacao",
    rating: 4.9,
    reviews: 89,
    distance: "3.5 km",
    services: ["Frenos", "Suspensión", "Alineación"],
    phone: "+58 424-987-6543",
    image: "/api/placeholder/80/80"
  },
  {
    id: 3,
    name: "José García",
    specialization: "Electricidad Automotriz",
    location: "Caracas, Altamira",
    rating: 4.7,
    reviews: 156,
    distance: "1.8 km",
    services: ["Sistema Eléctrico", "Aire Acondicionado", "Batería"],
    phone: "+58 414-555-7890",
    image: "/api/placeholder/80/80"
  }
];

const mockParts = [
  {
    id: 1,
    name: "Filtro de Aceite Toyota",
    price: "25.000 Bs",
    seller: "AutoPartes Caracas",
    image: "/api/placeholder/60/60",
    category: "Filtros"
  },
  {
    id: 2,
    name: "Pastillas de Freno Delanteras",
    price: "45.000 Bs",
    seller: "Frenos Total",
    image: "/api/placeholder/60/60",
    category: "Frenos"
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedMechanic, setSelectedMechanic] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);

  // Authentication screens
  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen 
          onSelectMechanic={(mechanic) => {
            setSelectedMechanic(mechanic);
            setCurrentScreen('mechanic-detail');
          }}
          onNavigate={setCurrentScreen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />;
      case 'search':
        return <SearchScreen 
          onSelectMechanic={(mechanic) => {
            setSelectedMechanic(mechanic);
            setCurrentScreen('mechanic-detail');
          }}
          onBack={() => setCurrentScreen('home')}
        />;
      case 'mechanic-detail':
        return <MechanicDetailScreen 
          mechanic={selectedMechanic}
          onBack={() => setCurrentScreen('home')}
          onChat={() => setCurrentScreen('chat')}
        />;
      case 'chat':
        return <ChatScreen 
          mechanic={selectedMechanic}
          onBack={() => setCurrentScreen('mechanic-detail')}
        />;
      case 'profile':
        return <ProfileScreen onBack={() => setCurrentScreen('home')} />;
      case 'marketplace':
        return <MarketplaceScreen onBack={() => setCurrentScreen('home')} />;
      default:
        return <HomeScreen 
          onSelectMechanic={(mechanic) => {
            setSelectedMechanic(mechanic);
            setCurrentScreen('mechanic-detail');
          }}
          onNavigate={setCurrentScreen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {renderScreen()}
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <button 
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center p-2 ${currentScreen === 'home' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Home size={20} />
            <span className="text-xs mt-1">Inicio</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('search')}
            className={`flex flex-col items-center p-2 ${currentScreen === 'search' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Search size={20} />
            <span className="text-xs mt-1">Buscar</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('marketplace')}
            className={`flex flex-col items-center p-2 ${currentScreen === 'marketplace' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ShoppingCart size={20} />
            <span className="text-xs mt-1">Repuestos</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center p-2 ${currentScreen === 'profile' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <User size={20} />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Auth Screen Component
function AuthScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login
    onLogin({ name: 'Juan Pérez', email: email });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-6">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Fixi</h1>
          <p className="text-gray-600 mt-2">Tu mecánico de confianza</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
            {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 hover:text-blue-700 text-sm"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </Card>
    </div>
  );
}

// Home Screen Component
function HomeScreen({ onSelectMechanic, onNavigate, searchQuery, onSearchChange }) {
  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-blue-600 px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-xl font-semibold">¡Hola, Juan!</h1>
            <p className="text-blue-100 text-sm">¿Qué necesita tu auto hoy?</p>
          </div>
          <Avatar>
            <AvatarFallback className="bg-blue-500 text-white">JP</AvatarFallback>
          </Avatar>
        </div>

        {/* Quick Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Buscar mecánicos cerca de ti..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-white"
            onFocus={() => onNavigate('search')}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 -mt-4 mb-6">
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Acciones Rápidas</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center">
              <Wrench className="w-5 h-5 mb-1" />
              <span className="text-xs">Emergencia</span>
            </Button>
            <Button variant="outline" className="h-auto py-3 flex flex-col items-center">
              <Calendar className="w-5 h-5 mb-1" />
              <span className="text-xs">Agendar</span>
            </Button>
          </div>
        </Card>
      </div>

      {/* Nearby Mechanics */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Mecánicos Cercanos</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('search')}>
            Ver todos
          </Button>
        </div>

        <div className="space-y-3">
          {mockMechanics.slice(0, 3).map((mechanic) => (
            <Card key={mechanic.id} className="p-4" onClick={() => onSelectMechanic(mechanic)}>
              <div className="flex items-center space-x-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback>{mechanic.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-medium">{mechanic.name}</h4>
                  <p className="text-sm text-gray-600">{mechanic.specialization}</p>
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm ml-1">{mechanic.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-600">{mechanic.distance}</span>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="text-xs">
                    {mechanic.services[0]}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// Search Screen Component
function SearchScreen({ onSelectMechanic, onBack }) {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4 pt-12">
        <div className="flex items-center space-x-3 mb-4">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Buscar Mecánicos</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input placeholder="Buscar por nombre o especialidad..." className="pl-10" />
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-4">
        <div className="flex space-x-2 overflow-x-auto">
          <Button 
            variant={activeFilter === 'all' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setActiveFilter('all')}
          >
            Todos
          </Button>
          <Button 
            variant={activeFilter === 'motor' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setActiveFilter('motor')}
          >
            Motor
          </Button>
          <Button 
            variant={activeFilter === 'frenos' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setActiveFilter('frenos')}
          >
            Frenos
          </Button>
          <Button 
            variant={activeFilter === 'electrico' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setActiveFilter('electrico')}
          >
            Eléctrico
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="px-4 space-y-3">
        {mockMechanics.map((mechanic) => (
          <Card key={mechanic.id} className="p-4" onClick={() => onSelectMechanic(mechanic)}>
            <div className="flex items-center space-x-3">
              <Avatar className="w-14 h-14">
                <AvatarFallback>{mechanic.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="font-medium">{mechanic.name}</h4>
                <p className="text-sm text-gray-600">{mechanic.specialization}</p>
                <div className="flex items-center mt-1 space-x-1">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-600">{mechanic.location}</span>
                </div>
                <div className="flex items-center mt-1 space-x-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm ml-1">{mechanic.rating}</span>
                    <span className="text-xs text-gray-500 ml-1">({mechanic.reviews})</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-blue-600">{mechanic.distance}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Mechanic Detail Screen Component
function MechanicDetailScreen({ mechanic, onBack, onChat }) {
  if (!mechanic) return null;

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4 pt-12">
        <div className="flex items-center space-x-3">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Perfil del Mecánico</h1>
        </div>
      </div>

      {/* Mechanic Info */}
      <div className="px-4 py-6">
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="text-lg">{mechanic.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{mechanic.name}</h2>
              <p className="text-gray-600">{mechanic.specialization}</p>
              <div className="flex items-center mt-2 space-x-1">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{mechanic.location}</span>
              </div>
              <div className="flex items-center mt-1 space-x-2">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm ml-1 font-medium">{mechanic.rating}</span>
                  <span className="text-xs text-gray-500 ml-1">({mechanic.reviews} reseñas)</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-sm text-blue-600 font-medium">{mechanic.distance}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Servicios</h3>
            <div className="flex flex-wrap gap-2">
              {mechanic.services.map((service, index) => (
                <Badge key={index} variant="secondary">{service}</Badge>
              ))}
            </div>
          </div>

          {/* Contact Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button className="bg-green-600 hover:bg-green-700" asChild>
              <a href={`tel:${mechanic.phone}`}>
                <Phone className="w-4 h-4 mr-2" />
                Llamar
              </a>
            </Button>
            <Button variant="outline" onClick={onChat}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Request */}
      <div className="px-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Solicitar Servicio</h3>
          <p className="text-sm text-gray-600 mb-4">Describe brevemente qué necesita tu vehículo</p>
          <textarea 
            className="w-full p-3 border rounded-lg text-sm resize-none"
            rows="3"
            placeholder="Ej: Mi auto hace un ruido extraño al frenar..."
          />
          <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
            Enviar Solicitud
          </Button>
        </Card>
      </div>
    </div>
  );
}

// Chat Screen Component
function ChatScreen({ mechanic, onBack }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "¡Hola! ¿En qué puedo ayudarte con tu vehículo?", sender: 'mechanic', time: '10:30' },
    { id: 2, text: "Hola, mi auto hace un ruido extraño al frenar", sender: 'user', time: '10:32' },
    { id: 3, text: "¿Podrías describir el tipo de ruido? ¿Es un chirrido o más bien un golpeteo?", sender: 'mechanic', time: '10:33' }
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: message,
        sender: 'user',
        time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      }]);
      setMessage('');
    }
  };

  return (
    <div className="pb-20 bg-slate-50 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4 pt-12">
        <div className="flex items-center space-x-3">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <Avatar className="w-10 h-10">
            <AvatarFallback>{mechanic?.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-lg font-semibold">{mechanic?.name}</h1>
            <p className="text-sm text-green-600">En línea</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-2xl ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-900'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t px-4 py-4">
        <div className="flex space-x-2">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <Button onClick={sendMessage} size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Profile Screen Component
function ProfileScreen({ onBack }) {
  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-blue-600 px-4 pt-12 pb-6">
        <div className="flex items-center space-x-3 mb-6">
          <button onClick={onBack} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-white text-lg font-semibold">Mi Perfil</h1>
        </div>

        <div className="flex items-center space-x-4">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="bg-blue-500 text-white text-lg">JP</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-white text-xl font-semibold">Juan Pérez</h2>
            <p className="text-blue-100">juan@email.com</p>
            <p className="text-blue-100 text-sm">Cliente desde 2024</p>
          </div>
        </div>
      </div>

      {/* Profile Options */}
      <div className="px-4 py-6 space-y-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Mis Vehículos</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Car className="w-8 h-8 text-blue-600" />
              <div>
                <p className="font-medium">Toyota Corolla 2018</p>
                <p className="text-sm text-gray-600">Placa: ABC123</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              + Agregar Vehículo
            </Button>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-4">Historial de Servicios</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <div>
                <p className="font-medium">Cambio de aceite</p>
                <p className="text-sm text-gray-600">Carlos Mendoza • 15 Ene 2024</p>
              </div>
              <Badge variant="outline">Completado</Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <div>
                <p className="font-medium">Revisión de frenos</p>
                <p className="text-sm text-gray-600">María Rodríguez • 8 Ene 2024</p>
              </div>
              <Badge variant="outline">Completado</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-3">
            <button className="flex items-center space-x-3 w-full text-left p-2 hover:bg-gray-50 rounded">
              <Settings className="w-5 h-5 text-gray-600" />
              <span>Configuración</span>
            </button>
            <button className="flex items-center space-x-3 w-full text-left p-2 hover:bg-gray-50 rounded">
              <User className="w-5 h-5 text-gray-600" />
              <span>Editar Perfil</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Marketplace Screen Component
function MarketplaceScreen({ onBack }) {
  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4 pt-12">
        <div className="flex items-center space-x-3 mb-4">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Repuestos</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input placeholder="Buscar repuestos..." className="pl-10" />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-4">
        <div className="flex space-x-2 overflow-x-auto">
          <Button variant="default" size="sm">Filtros</Button>
          <Button variant="outline" size="sm">Frenos</Button>
          <Button variant="outline" size="sm">Motor</Button>
          <Button variant="outline" size="sm">Aceites</Button>
          <Button variant="outline" size="sm">Batería</Button>
        </div>
      </div>

      {/* Parts Grid */}
      <div className="px-4 grid grid-cols-2 gap-4">
        {mockParts.map((part) => (
          <Card key={part.id} className="p-3">
            <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
              <div className="w-12 h-12 bg-gray-300 rounded"></div>
            </div>
            <h4 className="font-medium text-sm mb-1">{part.name}</h4>
            <p className="text-blue-600 font-semibold">{part.price}</p>
            <p className="text-xs text-gray-600 mb-3">{part.seller}</p>
            <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600">
              Contactar
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}