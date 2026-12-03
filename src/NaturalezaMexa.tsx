import React, { useState, useRef, useEffect } from "react";
import {
  Leaf,
  Camera,
  MessageSquare,
  Search,
  Menu,
  X,
  Upload,
  Sprout,
  Droplets,
  Sun,
  Send,
  Loader2,
  Settings,
  Key,
  AlertTriangle,
  Filter,
  Video,
  CameraOff,
  CheckCircle,
  AlertCircle,
  Activity,
} from "lucide-react";

// --- Constantes y Configuración ---

// --- Tipos e Interfaces ---

interface Plant {
  id: number;
  name: string;
  scientificName: string;
  category: string;
  description: string;
  care: {
    water: string;
    light: string;
    tips: string;
  };
  // Nuevo campo de salud
  health?: {
    status: "Sana" | "Enferma" | "Cuidado Necesario" | "Desconocido";
    diagnosis: string;
    recommendations: string;
  };
  image: string;
  region: string;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

// --- Base de Datos Estática (Catálogo) ---

const mexicanPlants: Plant[] = [
  {
    id: 1,
    name: "Ahuehuete",
    scientificName: "Taxodium mucronatum",
    category: "Árboles",
    description:
      "El Árbol Nacional de México. Es un ciprés de río longevo y de gran diámetro. Simboliza la perennidad y grandeza.",
    care: {
      water:
        "Abundante. Requiere suelos muy húmedos o estar cerca de cuerpos de agua.",
      light: "Sol directo.",
      tips: "Necesita mucho espacio para sus raíces. No apto para macetas pequeñas.",
    },
    image:
      "https://cloudfront-us-east-1.images.arcpublishing.com/eluniversal/BTXEXIZHSZEA3MPP6FNSXHKJMI.png",
    region: "Centro y Sur de México",
  },
  {
    id: 2,
    name: "Dalia",
    scientificName: "Dahlia coccinea",
    category: "Flores",
    description:
      "La Flor Nacional de México. Apreciada por sus colores vibrantes y formas complejas. Los aztecas la usaban con fines ornamentales y medicinales.",
    care: {
      water: "Moderado. Mantener el suelo húmedo pero no encharcado.",
      light: "Pleno sol a sombra parcial.",
      tips: "Retirar las flores marchitas para estimular nueva floración.",
    },
    image:
      "https://services.meteored.com/img/article/cuidados-de-la-dalia-en-maceta-y-jardin-todo-lo-que-necesitas-saber-para-tener-flores-hermosas-todo-el-ano-1742930440373_512.png",
    region: "Bosques de pino-encino",
  },
  {
    id: 3,
    name: "Agave Azul",
    scientificName: "Agave tequilana",
    category: "Suculentas",
    description:
      "Planta suculenta icónica, base para la producción de tequila. Sus hojas carnosas y espinosas forman una roseta impresionante.",
    care: {
      water: "Escaso. Muy resistente a la sequía.",
      light: "Sol intenso y directo.",
      tips: "Suelo arenoso con excelente drenaje es crucial para evitar pudrición.",
    },
    image:
      "https://m.media-amazon.com/images/I/81he834121L._AC_UF894,1000_QL80_.jpg",
    region: "Jalisco y zonas áridas",
  },
  {
    id: 4,
    name: "Cempasúchil",
    scientificName: "Tagetes erecta",
    category: "Flores",
    description:
      "La flor de muertos. Sus pétalos naranjas y aroma distintivo guían a las almas. Esencial en la cultura mexicana.",
    care: {
      water: "Regular. 2-3 veces por semana.",
      light: "Sol directo.",
      tips: "Florece mejor después de las lluvias de verano.",
    },
    image:
      "https://www.gob.mx/cms/uploads/article/main_image/150783/Cempasuchil_1.jpeg",
    region: "Todo México (Cultivada)",
  },
  {
    id: 5,
    name: "Jacaranda",
    scientificName: "Jacaranda mimosifolia",
    category: "Árboles",
    description:
      "Árbol ornamental famoso por su espectacular floración violeta. Aporta sombra y belleza a las calles mexicanas.",
    care: {
      water: "Moderado. Prefiere suelos húmedos pero bien drenados.",
      light: "Pleno sol.",
      tips: "Poda ligera después de la floración para mantener su forma.",
    },
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b9/Jacaranda1212.jpg",
    region: "Climas templados y subtropicales",
  },
  {
    id: 6,
    name: "Nopal",
    scientificName: "Opuntia ficus-indica",
    category: "Cactáceas",
    description:
      "Planta suculenta emblemática de México. Sus pencas y frutos (tunas) son comestibles y tienen múltiples usos culinarios y medicinales.",
    care: {
      water: "Muy escaso. Resistente a la sequía.",
      light: "Sol pleno.",
      tips: "Evitar riegos excesivos para prevenir pudrición de raíces.",
    },
    image:
      "https://www.infobae.com/resizer/v2/AC4UPGZJPRHDDJW3ZROTM7OBIQ.jpg?auth=799d1c95b781f045bc8ac84c09249cc9b58a543b782e9e0ac6c3a0d2812c6b8b&smart=true&width=1200&height=1200&quality=85",
    region: "Zonas áridas y semiáridas",
  },
  {
    id: 7,
    name: "Orquídea Mexicana",
    scientificName: "Laelia speciosa",
    category: "Flores",
    description:
      "Orquídea nativa de México, apreciada por sus flores grandes y vistosas. Crece en bosques de pino-encino a gran altitud.",
    care: {
      water: "Moderado. Riego semanal en verano, menos en invierno.",
      light: "Luz indirecta brillante.",
      tips: "Requiere buena circulación de aire y sustrato bien drenado.",
    },
    image:
      "https://media.admagazine.com/photos/61aa749e8318e8782742d7d6/16:9/w_2560%2Cc_limit/Orquideas.jpg",
    region: "Bosques de pino-encino en México",
  },
  {
    id: 8,
    name: "Palma de Guanacaste",
    scientificName: "Enterolobium cyclocarpum",
    category: "Árboles",
    description:
      "Árbol majestuoso conocido por su amplia copa y semillas en forma de oreja. Proporciona sombra y es un símbolo de la biodiversidad mexicana.",
    care: {
      water: "Abundante. Prefiere suelos húmedos.",
      light: "Pleno sol.",
      tips: "Necesita espacio para crecer, no apto para jardines pequeños.",
    },
    image: "https://periodicomensaje.com/images/2022-PalmaAceite.jpg",
    region: "Regiones tropicales y subtropicales",
  },
  {
    id: 9,
    name: "Flor de Mayo",
    scientificName: "Plumeria rubra",
    category: "Arbustos",
    description:
      "Arbusto o pequeño árbol conocido por sus fragantes flores blancas con centro amarillo. Muy utilizado en jardines y ceremonias tradicionales.",
    care: {
      water: "Moderado. Riego semanal.",
      light: "Pleno sol.",
      tips: "Podar después de la floración para fomentar un crecimiento compacto.",
    },
    image:
      "https://services.meteored.com/img/article/cuidados-de-la-flor-de-mayo-guia-facil-para-tener-una-plumeria-rubra-sana-y-floreada-1746825165995_1280.png",
    region: "Zonas tropicales y subtropicales",
  },
];

// --- Componente Principal ---

export default function JardinIA() {
  const [activeTab, setActiveTab] = useState<
    "home" | "catalog" | "identify" | "chat"
  >("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [apiKey, setApiKey] = useState<string>(() =>
    window.localStorage.getItem("jardin_ia_openai_api_key") || ""
  );
  const [showKeyModal, setShowKeyModal] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Hero changeTab={setActiveTab} />;
      case "catalog":
        return <Catalog />;
      case "identify":
        return <PlantIdentifier apiKey={apiKey} />;
      case "chat":
        return <Chatbot apiKey={apiKey} />;
      default:
        return <Hero changeTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-emerald-200">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-stone-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setActiveTab("home")}
            >
              <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-lg shadow-emerald-600/20">
                <Leaf size={32} />
              </div>
              <span className="text-3xl font-extrabold tracking-tight text-emerald-950 font-serif">
                JardinIA
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setActiveTab("home")}
                className={`${
                  activeTab === "home"
                    ? "text-emerald-600 font-medium"
                    : "text-stone-500 hover:text-emerald-600"
                } transition-colors text-lg`}
              >
                Inicio
              </button>
              <button
                onClick={() => setActiveTab("catalog")}
                className={`${
                  activeTab === "catalog"
                    ? "text-emerald-600 font-medium"
                    : "text-stone-500 hover:text-emerald-600"
                } transition-colors text-lg`}
              >
                Catálogo
              </button>
              <button
                onClick={() => setActiveTab("identify")}
                className={`${
                  activeTab === "identify"
                    ? "text-emerald-600 font-medium"
                    : "text-stone-500 hover:text-emerald-600"
                } transition-colors text-lg`}
              >
                Identificar
              </button>
              <button
                onClick={() => setActiveTab("chat")}
                className={`${
                  activeTab === "chat"
                    ? "text-emerald-600 font-medium"
                    : "text-stone-500 hover:text-emerald-600"
                } transition-colors text-lg`}
              >
                Asistente IA
              </button>
              <button
                onClick={() => setShowKeyModal(true)}
                className="text-stone-400 hover:text-emerald-600 p-2"
              >
                <Settings size={24} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-600 p-2"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 animate-in slide-in-from-top-5">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button
                onClick={() => {
                  setActiveTab("home");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-lg text-stone-600 hover:bg-emerald-50 rounded-md"
              >
                Inicio
              </button>
              <button
                onClick={() => {
                  setActiveTab("catalog");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-lg text-stone-600 hover:bg-emerald-50 rounded-md"
              >
                Catálogo
              </button>
              <button
                onClick={() => {
                  setActiveTab("identify");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-lg text-stone-600 hover:bg-emerald-50 rounded-md"
              >
                Identificar
              </button>
              <button
                onClick={() => {
                  setActiveTab("chat");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-lg text-stone-600 hover:bg-emerald-50 rounded-md"
              >
                Asistente IA
              </button>
              <button
                onClick={() => {
                  setShowKeyModal(true);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-lg text-stone-600 hover:bg-emerald-50 rounded-md flex items-center gap-2"
              >
                <Settings size={20} /> Configurar API
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20 min-h-[calc(100vh-4rem)]">{renderContent()}</main>

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-bold text-stone-800 mb-2 flex items-center gap-2">
              <Key className="text-emerald-600" size={20} /> Configurar API
            </h3>
            <p className="text-sm text-stone-500 mb-4">
              Ingresa tu API Key de OpenAI. Se guardará únicamente
              en este navegador.
            </p>
            <input
              type="password"
              placeholder="Pegar API Key aquí..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full p-3 border border-stone-300 rounded-lg mb-4 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  window.localStorage.setItem("jardin_ia_openai_api_key", apiKey.trim());
                  setShowKeyModal(false);
                }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Componente: Hero (Inicio) ---
function Hero({ changeTab }: { changeTab: (tab: any) => void }) {
  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-stone-900 tracking-tight mb-6">
            Descubre la flora de{" "}
            <span className="text-emerald-600">México</span>
          </h1>
          <p className="mt-4 text-xl text-stone-600 max-w-2xl mx-auto mb-10">
            JardinIA utiliza inteligencia artificial real para identificar
            plantas al instante, enseñarte sus cuidados y resolver tus dudas
            botánicas.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => changeTab("identify")}
              className="px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition-all hover:scale-105 flex items-center gap-2"
            >
              <Camera size={20} /> Identificar Planta
            </button>
            <button
              onClick={() => changeTab("chat")}
              className="px-8 py-4 bg-white text-emerald-700 border border-emerald-200 rounded-full font-semibold shadow-sm hover:bg-emerald-50 transition-all flex items-center gap-2"
            >
              <MessageSquare size={20} /> Hablar con IA
            </button>
            <button
              onClick={() => changeTab("catalog")}
              className="px-8 py-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-full font-semibold shadow-sm hover:bg-emerald-100 transition-all flex items-center gap-2"
            >
              <Search size={20} /> Explorar Catálogo
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-yellow-50 rounded-full blur-3xl opacity-60 -z-10"></div>
    </div>
  );
}

// --- Componente: Catálogo Mejorado ---
function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  useEffect(() => {
    if (!selectedPlant) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPlant(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPlant]);

  // Obtener categorías únicas dinámicamente
  const categories = [
    "Todos",
    ...Array.from(new Set(mexicanPlants.map((p) => p.category))),
  ];

  // Lógica de filtrado
  const filteredPlants = mexicanPlants.filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.region.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "Todos" || plant.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-stone-800 mb-6 border-l-4 border-emerald-500 pl-4">
          Flora Nativa
        </h2>

        {/* Controles de Filtro y Búsqueda */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-stone-100">
          {/* Barra de Búsqueda */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-stone-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar por nombre, científico o región..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-stone-200 rounded-xl leading-5 bg-stone-50 placeholder-stone-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Filtros por Categoría (Pills) */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid de Resultados */}
      {filteredPlants.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlants.map((plant) => (
            <div
              key={plant.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-stone-100 group flex flex-col h-full"
            >
              <button
                type="button"
                onClick={() => setSelectedPlant(plant)}
                aria-label={`Ver información de ${plant.name}`}
                className="h-64 w-full overflow-hidden relative shrink-0 text-left"
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-emerald-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {plant.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium flex items-center gap-1">
                    <Sprout size={16} /> {plant.region}
                  </p>
                </div>
              </button>
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-stone-800">
                    {plant.name}
                  </h3>
                  <span className="text-xs italic text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    {plant.scientificName}
                  </span>
                </div>
                <p className="text-stone-600 text-sm mb-4 line-clamp-3 flex-grow">
                  {plant.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-stone-100">
                  <div className="flex items-start gap-2">
                    <Droplets
                      size={18}
                      className="text-blue-400 mt-1 shrink-0"
                    />
                    <div>
                      <p className="text-xs font-bold text-stone-700">Riego</p>
                      <p className="text-xs text-stone-500 line-clamp-2">
                        {plant.care.water}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sun size={18} className="text-amber-400 mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-stone-700">Luz</p>
                      <p className="text-xs text-stone-500 line-clamp-2">
                        {plant.care.light}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-stone-50 rounded-3xl border border-dashed border-stone-300">
          <div className="bg-stone-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-stone-400" />
          </div>
          <h3 className="text-xl font-bold text-stone-600">
            No se encontraron plantas
          </h3>
          <p className="text-stone-400 mt-2">
            Intenta ajustar tus filtros o búsqueda.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setActiveCategory("Todos");
            }}
            className="mt-4 text-emerald-600 font-medium hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {selectedPlant && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedPlant(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="plant-detail-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPlant(null)}
              aria-label="Cerrar información"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-stone-700 shadow hover:bg-white"
            >
              <X size={22} />
            </button>
            <img
              src={selectedPlant.image}
              alt={selectedPlant.name}
              className="h-64 w-full object-cover sm:h-80"
            />
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                {selectedPlant.category}
              </span>
              <h2
                id="plant-detail-title"
                className="mt-3 text-3xl font-bold text-stone-800"
              >
                {selectedPlant.name}
              </h2>
              <p className="mt-1 text-sm italic text-emerald-700">
                {selectedPlant.scientificName}
              </p>
              <p className="mt-5 leading-relaxed text-stone-600">
                {selectedPlant.description}
              </p>
              <p className="mt-4 text-sm text-stone-600">
                <span className="font-semibold text-stone-800">Región: </span>
                {selectedPlant.region}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-blue-700">
                    <Droplets size={18} />
                    <h3 className="font-semibold">Riego</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {selectedPlant.care.water}
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-amber-700">
                    <Sun size={18} />
                    <h3 className="font-semibold">Luz</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {selectedPlant.care.light}
                  </p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-emerald-700">
                    <Sprout size={18} />
                    <h3 className="font-semibold">Consejo</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {selectedPlant.care.tips}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

// --- Componente: Identificador con Diagnóstico ---
function PlantIdentifier({ apiKey }: { apiKey: string }) {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<Plant | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null); // Nuevo estado para el stream

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Efecto para asignar el stream al video cuando el elemento ya existe en el DOM
  useEffect(() => {
    if (isCameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current
        .play()
        .catch((err) => console.error("Error al reproducir video:", err));
    }
  }, [isCameraOpen, stream]);

  // --- Funciones de Cámara ---
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      // Guardamos el stream en estado primero
      setStream(mediaStream);
      // Luego activamos la bandera para que React renderice el elemento <video>
      setIsCameraOpen(true);
      setError(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError(
        "No se pudo acceder a la cámara. Verifica los permisos del navegador."
      );
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      // Ajustar dimensiones
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setImage(dataUrl);
        stopCamera();
        setResult(null); // Limpiar resultado anterior
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image || !apiKey) {
      setError("Falta la imagen o la API Key.");
      return;
    }

    setAnalyzing(true);
    setError(null);

    try {
      // 1. Preparar el Prompt mejorado para diagnóstico
      const prompt = `
        Actúa como un agrónomo y botánico experto. Analiza esta imagen con detalle.
        Responde ESTRICTAMENTE en formato JSON crudo (sin bloques de código markdown) con la siguiente estructura exacta:
        {
          "name": "Nombre común de la planta",
          "scientificName": "Nombre científico",
          "category": "Tipo de planta",
          "description": "Breve descripción botánica",
          "care": {
            "water": "Frecuencia de riego recomendada",
            "light": "Necesidades de luz",
            "tips": "Consejo clave de cuidado"
          },
          "region": "Región de origen o distribución en México",
          "health": {
            "status": "Sana" | "Enferma" | "Cuidado Necesario" | "Desconocido",
            "diagnosis": "Diagnóstico detallado del estado visible (manchas, marchitez, color de hojas, plagas visibles, etc.)",
            "recommendations": "Acciones específicas paso a paso para mejorar su salud o mantenerla así"
          }
        }
        Si no hay una planta clara en la imagen, devuelve un JSON con "name": "No identificada" y explica por qué en "description".
      `;

      // 2. Hacer la petición a OpenAI
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "user",
                content: [
                  { type: "text", text: prompt },
                  {
                    type: "image_url",
                    image_url: { url: image },
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(
          errData.error?.message || "Error conectando con la API de OpenAI"
        );
      }

      const data = await response.json();
      const textResponse = data.choices?.[0]?.message?.content;

      if (!textResponse) throw new Error("No se recibió respuesta de la IA");

      const cleanJson = textResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      const parsedData = JSON.parse(cleanJson);

      setResult({
        id: Date.now(),
        image: image,
        ...parsedData,
      });
    } catch (err: any) {
      console.error(err);
      setError(`Error: ${err.message}`);
    } finally {
      setAnalyzing(false);
    }
  };

  // Helper para color del estado de salud
  const getHealthColor = (status: string) => {
    if (!status) return "bg-gray-100 text-gray-800 border-gray-200";
    if (status.includes("Sana"))
      return "bg-green-50 text-green-700 border-green-200";
    if (status.includes("Enferma") || status.includes("Cuidado"))
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-blue-50 text-blue-700 border-blue-200";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
        <div className="p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-stone-800 mb-4">
            Identificador & Doctor de Plantas
          </h2>
          <p className="text-stone-500 mb-8">
            Sube una foto o usa tu cámara. La IA identificará la planta y te
            dará un diagnóstico de salud completo.
          </p>

          {/* Área de Visualización (Cámara o Imagen) */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-100 h-64 md:h-96 flex items-center justify-center mb-6 border-2 border-dashed border-stone-300">
            {/* 1. Vista de Cámara Activa */}
            {isCameraOpen ? (
              <div className="relative w-full h-full bg-black">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                ></video>
                <div className="absolute bottom-4 left-0 w-full flex justify-center gap-4">
                  <button
                    onClick={takePhoto}
                    className="bg-white rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
                  >
                    <div className="w-12 h-12 rounded-full border-4 border-emerald-600 bg-emerald-100"></div>
                  </button>
                  <button
                    onClick={stopCamera}
                    className="absolute right-8 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full backdrop-blur-md"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
            ) : image ? (
              /* 2. Vista de Imagen Capturada/Subida */
              <div className="relative w-full h-full">
                <img
                  src={image}
                  alt="Preview"
                  className="h-full w-full object-contain"
                />
                <button
                  onClick={() => {
                    setImage(null);
                    setResult(null);
                    setError(null);
                  }}
                  className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 backdrop-blur-md"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              /* 3. Estado Inicial (Botones) */
              <div className="flex flex-col gap-4 items-center p-6">
                <div className="bg-emerald-100 p-4 rounded-full">
                  <Camera size={40} className="text-emerald-600" />
                </div>
                <p className="text-stone-500 font-medium">
                  Elige una opción para empezar
                </p>
                <div className="flex flex-wrap gap-3 justify-center w-full">
                  <button
                    onClick={startCamera}
                    className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold shadow-md hover:bg-emerald-700 flex items-center gap-2 transition-all"
                  >
                    <Video size={20} /> Abrir Cámara
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-white text-stone-600 border border-stone-300 rounded-xl font-semibold hover:bg-stone-50 flex items-center gap-2 transition-all"
                  >
                    <Upload size={20} /> Subir Foto
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Elementos ocultos necesarios */}
          <canvas ref={canvasRef} className="hidden"></canvas>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />

          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl flex items-center justify-center gap-2 text-sm text-left animate-in fade-in">
              <AlertTriangle size={20} className="shrink-0" /> {error}
            </div>
          )}

          {image && !result && !error && (
            <button
              onClick={analyzeImage}
              disabled={analyzing}
              className="mt-4 w-full md:w-auto px-12 py-4 bg-emerald-600 text-white rounded-full font-bold shadow-lg hover:bg-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 transition-all mx-auto"
            >
              {analyzing ? (
                <>
                  <Loader2 className="animate-spin" /> Diagnosticando con IA...
                </>
              ) : (
                <>
                  <Activity /> Analizar y Diagnosticar
                </>
              )}
            </button>
          )}

          {/* --- RESULTADOS DIAGNÓSTICO --- */}
          {result && (
            <div className="mt-10 text-left animate-in slide-in-from-bottom-5">
              {/* Encabezado Principal */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-stone-100 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Identificación Exitosa
                    </span>
                    {result.category && (
                      <span className="text-stone-400 text-xs px-2">
                        • {result.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">
                    {result.name}
                  </h3>
                  <p className="text-emerald-600 italic">
                    {result.scientificName}
                  </p>
                </div>
                {result.health && (
                  <div
                    className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${getHealthColor(
                      result.health.status
                    )}`}
                  >
                    {result.health.status.includes("Sana") ? (
                      <CheckCircle size={20} />
                    ) : (
                      <AlertCircle size={20} />
                    )}
                    <div>
                      <p className="text-xs opacity-80 uppercase font-bold tracking-wide">
                        Estado de Salud
                      </p>
                      <p className="font-bold text-lg leading-none">
                        {result.health.status}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Columna Izquierda: Detalles Botánicos */}
                <div className="space-y-6">
                  <div className="bg-stone-50 p-5 rounded-2xl border border-stone-100">
                    <h4 className="font-bold text-stone-800 mb-2 flex items-center gap-2">
                      <Leaf size={18} className="text-emerald-500" />{" "}
                      Descripción
                    </h4>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      {result.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-2 mb-1 text-blue-700 font-semibold">
                        <Droplets size={16} /> Riego
                      </div>
                      <p className="text-sm text-stone-600">
                        {result.care.water}
                      </p>
                    </div>
                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                      <div className="flex items-center gap-2 mb-1 text-amber-700 font-semibold">
                        <Sun size={16} /> Luz
                      </div>
                      <p className="text-sm text-stone-600">
                        {result.care.light}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha: Diagnóstico de Salud (Nueva Sección) */}
                {result.health && (
                  <div className="bg-white border-2 border-emerald-100 rounded-2xl p-6 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>
                    <div className="relative z-10">
                      <h4 className="text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
                        <Activity className="text-emerald-500" /> Diagnóstico
                        del Doctor
                      </h4>

                      <div className="mb-4">
                        <p className="text-xs font-bold text-stone-500 uppercase tracking-wide mb-1">
                          Análisis Visual
                        </p>
                        <p className="text-stone-700 bg-stone-50 p-3 rounded-lg text-sm border border-stone-100">
                          {result.health.diagnosis}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-stone-500 uppercase tracking-wide mb-1">
                          Recomendaciones / Tratamiento
                        </p>
                        <div className="bg-emerald-50 p-3 rounded-lg text-sm border border-emerald-100 text-emerald-900">
                          {result.health.recommendations}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Componente: Chatbot REAL ---
function Chatbot({ apiKey }: { apiKey: string }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "¡Hola! Soy JardinIA. Pregúntame sobre plantas mexicanas, cuidados o plagas. Estoy conectado a IA real.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || !apiKey) return;

    const userText = input;
    const userMsg: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Construir historial de chat para contexto
      const history = messages.map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      }));

      // Instrucción del sistema
      const systemPrompt =
        "Eres JardinIA, un asistente experto y amable especializado en botánica y jardinería de México. Responde de forma concisa y útil.";

      // Llamada REAL a la API de OpenAI
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              ...history.slice(-6),
              { role: "user", content: userText },
            ],
          }),
        }
      );

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(
          errData.error?.message || "Error conectando con la API de OpenAI"
        );
      }

      const data = await response.json();
      const botResponseText =
        data.choices?.[0]?.message?.content ||
        "Lo siento, tuve un problema conectando con mi cerebro digital.";

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Error de conexión. Verifica tu internet o la API Key.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 h-[calc(100vh-5rem)]">
      <div className="bg-white rounded-2xl shadow-xl border border-stone-200 h-full flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="bg-emerald-600 p-4 text-white flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold">Asistente JardinIA (Conectado)</h3>
            <p className="text-emerald-100 text-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>{" "}
              ChatGPT Activo
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === "user"
                    ? "bg-emerald-600 text-white rounded-br-none"
                    : "bg-white text-stone-700 border border-stone-100 rounded-bl-none"
                }`}
              >
                {/* Renderizar saltos de línea básicos */}
                {msg.text.split("\n").map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i !== msg.text.split("\n").length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-stone-100 flex gap-1 items-center">
                <span className="text-xs text-stone-400 mr-2">
                  JardinIA pensando
                </span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Pregunta sobre plagas, abonos, especies..."
              className="flex-1 p-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-[10px] text-stone-400">
              Powered by OpenAI API
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Icon helper
function SparklesIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}
