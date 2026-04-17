import { useState, useEffect } from 'react';

const KDS = () => {
    const [viewMode, setViewMode] = useState('TICKETS'); // TICKETS or RESUMEN (Batching)
    const [tickets, setTickets] = useState([
        { id: 'TKT-10', mesa: 'Mesa 4', tiempo: 12, items: ['2x Frappé Oreo', '1x Crepa Nutella'] },
        { id: 'TKT-11', mesa: 'Llevar', tiempo: 6, items: ['1x Carajillo', '1x Frappé Moka'] },
        { id: 'TKT-12', mesa: 'Domicilio', tiempo: 2, items: ['3x Frappé Oreo'] },
    ]);

    // Traffic Light (Semáforo de Tiempo)
    const getBorderColor = (minutos) => {
        if (minutos >= 10) return 'border-error animate-pulse'; // > 10 min: Red Pulse
        if (minutos >= 5) return 'border-warning';              // 5-10 min: Yellow
        return 'border-success';                                // 0-5 min: Green
    };

    const handleTicketComplete = (id) => {
        // In a real app, this would emit a Socket.io event and start a 10s Undo timer
        setTickets(tickets.filter(t => t.id !== id));
    };

    // Batching logic simulation
    const batchedItems = [
        { name: 'Frappé Oreo', count: 5, sources: 'TKT-10 (2), TKT-12 (3)' },
        { name: 'Crepa Nutella', count: 1, sources: 'TKT-10 (1)' },
        { name: 'Carajillo', count: 1, sources: 'TKT-11 (1)' },
        { name: 'Frappé Moka', count: 1, sources: 'TKT-11 (1)' },
    ];

    return (
        // Pure Black Background for KDS
        <div className="w-screen h-screen bg-black text-white flex flex-col p-4 font-sans">

            {/* Header & View Toggle */}
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold flex items-center gap-4">
                    👨‍🍳 KDS Cocina
                    <span className="text-sm font-normal text-gray-400">({tickets.length} órdenes activas)</span>
                </h1>

                <div className="flex bg-surface-elevated rounded-xl p-1 shadow-soft">
                    <button
                        onClick={() => setViewMode('TICKETS')}
                        className={`px-6 py-3 rounded-lg font-bold transition-colors ${viewMode === 'TICKETS' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        VISTA TICKETS
                    </button>
                    <button
                        onClick={() => setViewMode('RESUMEN')}
                        className={`px-6 py-3 rounded-lg font-bold transition-colors ${viewMode === 'RESUMEN' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        VISTA RESUMEN (BATCH)
                    </button>
                </div>
            </header>

            {/* Grid Content */}
            <main className="flex-1 overflow-x-auto pb-4">
                {viewMode === 'TICKETS' ? (

                    /* Kanban Style Horizontal List */
                    <div className="flex gap-6 h-full items-start">
                        {tickets.map(ticket => (
                            <div
                                key={ticket.id}
                                onClick={() => handleTicketComplete(ticket.id)}
                                className={`min-w-[300px] bg-surface-elevated border-4 ${getBorderColor(ticket.tiempo)} rounded-2xl flex flex-col overflow-hidden cursor-pointer hover:opacity-90 transition-opacity`}
                            >
                                <div className="bg-surface p-4 flex justify-between items-center border-b border-gray-700">
                                    <span className="font-bold text-xl">#{ticket.id}</span>
                                    <div className="flex flex-col items-end">
                                        <span className="text-sm text-gray-400">{ticket.mesa}</span>
                                        <span className={`font-mono font-bold ${ticket.tiempo >= 10 ? 'text-error' : ticket.tiempo >= 5 ? 'text-warning' : 'text-success'}`}>
                                            {ticket.tiempo} min
                                        </span>
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col gap-3">
                                    {ticket.items.map((item, i) => (
                                        <div key={i} className="text-lg font-mono border-b border-gray-700 pb-2 last:border-0">{item}</div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                ) : (

                    /* Batched Summary View */
                    <div className="grid grid-cols-4 gap-6 content-start">
                        {batchedItems.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-surface-elevated rounded-2xl p-6 border-l-8 border-primary flex gap-4 items-center cursor-pointer hover:bg-surface transition-colors"
                                onClick={() => alert(`Marcando ${item.count}x ${item.name} como LISTO en BD...`)}
                            >
                                <div className="bg-primary text-white font-black text-4xl w-16 h-16 rounded-xl flex items-center justify-center">
                                    {item.count}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold">{item.name}</span>
                                    <span className="text-sm text-gray-400 mt-2">Origen: {item.sources}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                )}
            </main>

            {/* Undo Button (Hidden by default, shown when ticket closed) */}
            <div className="fixed bottom-6 right-6 flex gap-4">
                {/* Example Undo Toast */}
                <div className="bg-surface-elevated border border-error px-6 py-4 rounded-xl shadow-soft flex items-center gap-6 opacity-0 pointer-events-none">
                    <span>Ticket #TKT-09 completado.</span>
                    <button className="text-error font-bold flex items-center gap-2">
                        <span>Deshacer</span>
                        <span className="text-sm font-mono">(9s)</span>
                    </button>
                </div>
            </div>

        </div>
    );
};

export default KDS;
