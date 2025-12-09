import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { Search, Users, TrendingUp, Database, RefreshCw, Zap, User, Briefcase } from 'lucide-react';

export default function SimpsonsDashboard() {
  const [characters, setCharacters] = useState([]);
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedChar, setSelectedChar] = useState(null);
  const [stats, setStats] = useState({ total: 0, alive: 0, dead: 0, unknown: 0 });
  
  // URL de tu API - CAMBIA ESTO por tu URL real
  const API_URL = 'http://127.0.0.1:8000/api/characters/';
  
 
  useEffect(() => {
    fetchCharacters();
  }, []);

  useEffect(() => {
    const filtered = characters.filter(char =>
      char.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCharacters(filtered);
  }, [searchTerm, characters]);

  useEffect(() => {
    calculateStats();
  }, [characters]);

  const fetchCharacters = async () => {
    setLoading(true);
    try {
      // Intenta conectar con tu API real
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setCharacters(data);
      } else {
        // Si falla, usa datos de ejemplo
        console.log('Using mock data - Start your Python API!');
        setCharacters(mockCharacters);
      }
    } catch (error) {
      console.log('API not available, using mock data');
      setCharacters(mockCharacters);
    }
    setLoading(false);
  };

  const calculateStats = () => {
    const total = characters.length;
    
    // Función auxiliar para limpiar el texto: 
    // 1. Convierte a String (por si es null)
    // 2. Pasa a minúsculas
    // 3. .trim() borra espacios en blanco al inicio y final
    const clean = (status) => String(status || "").toLowerCase().trim();

    const alive = characters.filter(c => clean(c.status) === 'alive').length;
    
    // Ahora atrapamos "Dead", "dead", "Dead ", "DEAD" y hasta "deceased"
    const dead = characters.filter(c => {
        const s = clean(c.status);
        return s === 'dead' || s === 'deceased';
    }).length;
    
    const unknown = total - alive - dead;
    
    setStats({ total, alive, dead, unknown });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Alive': return 'bg-green-100 text-green-800 border-green-300';
      case 'Dead': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
   /* Main page */
    <div className="min-h-screen bg-yellow-400 font-sans p-8">
      
      {/* Título Principal */}
      <h1 className="text-5xl font-extrabold text-center mb-10 text-slate-900 drop-shadow-md">
        The Simpsons API Dashboard
      </h1>
  
      {/* 2. Sección de Estadísticas */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center">
          <span className="text-3xl">👥</span>
          <h3 className="font-bold">Total</h3>
          <p className="text-2xl font-bold text-blue-600">{stats.total || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center">
          <span className="text-3xl">❤️</span>
          <h3 className="font-bold">Vivos</h3>
          <p className="text-2xl font-bold text-green-600">{stats.alive || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center">
          <span className="text-3xl">💀</span>
          <h3 className="font-bold">Fallecidos</h3>
          <p className="text-2xl font-bold text-red-600">{stats.dead || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center">
          <span className="text-3xl">❓</span>
          <h3 className="font-bold">Desconocido</h3>
          <p className="text-2xl font-bold text-gray-600">{stats.unknown || 0}</p>
        </div>
      </div>
  
      {/* 3. Personajes*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-6 max-w-7xl mx-auto">
        
        {characters.map((char) => (
          <Link 
            to={`/character/${char.id}`} 
            key={char.id} 
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-black cursor-pointer flex flex-col"
          >
            
            {/* Imagen */}
            <div className="h-80 w-full bg-sky-300 flex justify-center items-end overflow-hidden relative">
               <div className="absolute top-6 left-6 text-white opacity-60 text-5xl">☁️</div>
               <div className="absolute top-12 right-12 text-white opacity-60 text-4xl">☁️</div>
               
               <img 
                 src={char.image} 
                 alt={char.name} 
                 className="h-full object-contain drop-shadow-2xl" 
               />
            </div>
  
            {/* DATOS DEL PERSONAJE */}
            <div className="p-6 border-t-4 border-black bg-white flex-grow">
              <h2 className="font-['Luckiest_Guy'] text-3xl text-slate-900 tracking-wide mb-3 text-center">
                {char.name}
              </h2>
              
              <div className="flex justify-center items-center gap-3 mb-2">
                <span className={`w-4 h-4 rounded-full ${char.status === 'Alive' ? 'bg-green-500' : 'bg-red-500'} border-2 border-black`}></span>
                <p className="text-gray-800 font-bold text-lg">{char.status}</p>
              </div>
              
              <p className="text-gray-500 italic text-center text-md">
                {char.occupation || "Ocupación desconocida"}
              </p>
            </div> 
          </Link>
        ))}
  
      </div> 
  
    </div> 
  )};
