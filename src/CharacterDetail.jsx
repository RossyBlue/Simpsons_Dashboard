import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function CharacterDetail() {
  const { id } = useParams(); // ID de la URL
  const [character, setCharacter] = useState(null);

  useEffect(() => {
   
      fetch(`http://127.0.0.1:8000/api/characters/${id}/`) 
      .then(res => res.json())
      .then(data => setCharacter(data))
      .catch(err => console.error("Error cargando personaje:", err));
  }, [id]);

  if (!character) {
    return (
      <div className="min-h-screen bg-yellow-400 flex items-center justify-center">
        <h1 className="text-4xl font-['Luckiest_Guy'] animate-bounce">Cargando... 🍩</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-400 font-sans p-8">
      
      {/* Botón Volver */}
      <Link to="/" className="inline-block bg-white text-black px-6 py-3 rounded-full font-bold shadow-lg hover:bg-slate-900 hover:text-white transition-colors mb-8 border-2 border-black">
        ⬅ Volver al Dashboard
      </Link>

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-black">
        
        {/* Encabezado con Imagen */}
        <div className="bg-sky-300 h-80 flex items-end justify-center relative">
            <div className="absolute top-10 left-10 text-6xl opacity-50">☁️</div>
            <div className="absolute top-20 right-20 text-6xl opacity-50">☁️</div>
            
            <img 
              src={character.image} 
              alt={character.name} 
              className="h-96 object-contain drop-shadow-2xl transform translate-y-4" 
            />
        </div>

        {/* Cuerpo de Información */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-start border-b-4 border-gray-100 pb-6 mb-6">
            <div>
              <h1 className="text-6xl font-['Luckiest_Guy'] text-slate-900 mb-2">{character.name}</h1>
              <p className="text-2xl text-gray-500 italic">{character.occupation || "Ocupación desconocida"}</p>
            </div>
            
            <div className={`mt-4 md:mt-0 px-6 py-2 rounded-full border-2 border-black font-bold text-xl ${character.status === 'Alive' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {character.status === 'Alive' ? '❤️ Vivo' : '💀 Fallecido'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Descripción */}
            <div>
              <h3 className="text-2xl font-black mb-4 flex items-center gap-2">📝 Datos</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li><strong>Género:</strong> {character.gender || 'Desconocido'}</li>
              </ul>
            </div>

            {/* Lista de Capítulos / Episodios */}
            <div>
              <h3 className="text-2xl font-black mb-4 flex items-center gap-2">📺 Apariciones</h3>
              <div className="max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {character.episodes && character.episodes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {character.episodes.map((ep, index) => (
                      <span key={index} className="bg-slate-100 hover:bg-yellow-300 hover:scale-105 transition-all px-3 py-1 rounded-lg text-sm font-medium border border-gray-300 cursor-default">
                        {ep}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">No hay registro de episodios.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CharacterDetail;