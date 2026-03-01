import React, { useState } from 'react';
import { Send, Paperclip, Shield, Clock, AlertCircle, MessageSquare } from 'lucide-react';

const ChatOperativo = () => {
  const [mensaje, setMensaje] = useState("");

  return (
    <div className="flex h-screen w-full bg-[#0b0e14] text-slate-300 overflow-hidden fixed top-0 left-0">
      {/* Sidebar - Barra Lateral Izquierda */}
      <aside className="w-80 bg-[#151921] border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Shield size={20} />
          </div>
          <h1 className="text-lg font-bold text-white uppercase tracking-wider">Intranet Ops</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <p className="text-[10px] font-bold text-slate-500 uppercase px-2">Incidencias Activas</p>
          <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-500/50 cursor-pointer">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">Urgente</span>
              <AlertCircle size={14} className="text-red-500" />
            </div>
            <h3 className="text-sm font-medium text-white">Tráfico Pesado - Ruta Norte</h3>
          </div>
        </div>
      </aside>

      {/* Ventana de Chat - Derecha */}
      <main className="flex-1 flex flex-col bg-[#0b0e14]">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-[#151921]/50 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/20">A</div>
            <div>
              <p className="text-sm font-bold text-white">Supervisor General</p>
              <p className="text-[10px] text-green-500 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> Sistema Conectado
              </p>
            </div>
          </div>
        </header>

        {/* Zona de Mensajes */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col">
          {/* Burbuja Recibida (Trabajador) */}
          <div className="flex flex-col items-start">
            <div className="max-w-[80%] bg-[#1e232d] p-4 rounded-2xl rounded-tl-none border border-slate-700/50">
              <p className="text-[10px] font-bold text-blue-400 mb-1">Trabajador #123</p>
              <p className="text-sm">Hola jefe, adjunto evidencia del tráfico detenido. No hay avance en 20 minutos.</p>
              <div className="mt-3 p-3 bg-black/40 rounded-lg border border-slate-700 flex items-center gap-2">
                <div className="text-slate-500"><MessageSquare size={16} /></div>
                <p className="text-[11px] text-slate-400">Evidencia_Video.mp4</p>
              </div>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 ml-2">19:42</span>
          </div>

          {/* Burbuja Enviada (Admin) */}
          <div className="flex flex-col items-end">
            <div className="max-w-[80%] bg-blue-600 p-4 rounded-2xl rounded-tr-none text-white shadow-lg shadow-blue-900/20">
              <p className="text-sm">Recibido. Revisa si la ruta alterna por la Av. Sur está despejada.</p>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 mr-2">19:45</span>
          </div>
        </div>

        {/* Barra de Input (Fondo) */}
        <div className="p-6 bg-[#0b0e14] border-t border-slate-800">
          <div className="max-w-4xl mx-auto flex items-center gap-3 bg-[#151921] p-2 rounded-2xl border border-slate-800 focus-within:border-blue-500/50 transition-all">
            <button className="p-3 text-slate-400 hover:text-white transition-colors">
              <Paperclip size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Escribir seguimiento de evidencia..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-200 px-2"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
            />
            <button className="bg-blue-600 hover:bg-blue-500 p-3 rounded-xl transition-all shadow-lg shadow-blue-600/30">
              <Send size={18} className="text-white"/>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatOperativo;