"use client";
import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import { 
  Trash2, Edit2, Save, FileSpreadsheet, 
  Plus, RefreshCcw, Camera, X 
} from 'lucide-react';
import { Poppins } from 'next/font/google';
import { initialSurveyors } from '../lib/data'; 

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

export default function AdminDashboard() {
  const [surveyors, setSurveyors] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ nama: '', tunggakanSekarang: 0, foto: '' });
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPerson, setNewPerson] = useState({ nama: '', tunggakan: 0, foto: '/placeholder-user.png' });

  const [mounted, setMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addPhotoRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedData = localStorage.getItem('leaderboard_data');
    if (savedData) {
      setSurveyors(JSON.parse(savedData));
    } else {
      setSurveyors(initialSurveyors);
    }
  }, []);

  const updateData = (newData: any[]) => {
    setSurveyors(newData);
    localStorage.setItem('leaderboard_data', JSON.stringify(newData));
    window.dispatchEvent(new Event('storage'));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = evt.target?.result;
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const excelData = XLSX.utils.sheet_to_json(ws) as any[];
        const formattedData = excelData.map((item: any, index: number) => ({
          id: Date.now() + index,
          nama: (item.Nama || item.nama || "Tanpa Nama").toString().trim(),
          tunggakanSekarang: parseInt(item.Tunggakan || item.tunggakan || 0),
          foto: "/placeholder-user.png" 
        }));
        if (formattedData.length > 0) {
          updateData(formattedData);
          alert(`Berhasil impor ${formattedData.length} data!`);
        }
      } catch (err) {
        alert("Gagal membaca Excel.");
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'add' | 'edit') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (type === 'add') setNewPerson({ ...newPerson, foto: base64String });
        else setEditForm({ ...editForm, foto: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    const personToAdd = { id: Date.now(), nama: newPerson.nama.trim(), tunggakanSekarang: newPerson.tunggakan, foto: newPerson.foto };
    updateData([personToAdd, ...surveyors]);
    setNewPerson({ nama: '', tunggakan: 0, foto: '/placeholder-user.png' });
    setShowAddForm(false);
  };

  const saveEdit = (id: number) => {
    const newData = surveyors.map(s => s.id === id ? { ...s, ...editForm } : s);
    updateData(newData);
    setEditingId(null);
  };

  const sortedSurveyors = [...surveyors].sort((a, b) => a.tunggakanSekarang - b.tunggakanSekarang);

  if (!mounted) return null;

  return (
    <div className={`${poppins.className} min-h-screen w-full text-white p-4 md:p-8 lg:p-12 relative overflow-x-hidden`}
      style={{ background: `radial-gradient(circle at center, #006b32 0%, #004d26 60%, #002b16 100%)` }}>
      
      {/* Ornamen Latar Belakang (Sama dengan Halaman Awal) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-yellow-500/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-2">
               <div className="bg-yellow-500 p-2 md:p-3 rounded-2xl text-black shadow-lg"><Edit2 size={20} className="md:w-6 md:h-6" /></div>
               <h1 className="text-2xl md:text-4xl font-black">Admin Panel</h1>
            </div>
            <p className="text-white/40 font-bold text-[10px] md:text-xs">Sinkronisasi Real-time ke TV</p>
          </div>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button onClick={() => setShowAddForm(!showAddForm)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm transition-all shadow-xl">
              {showAddForm ? <X size={16}/> : <Plus size={16} />} {showAddForm ? "Batal" : "Tambah"}
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm transition-all shadow-xl">
              <FileSpreadsheet size={16} /> Excel
            </button>
            <button onClick={() => { if(confirm("Reset data?")) updateData(initialSurveyors) }} className="p-3 md:p-4 bg-red-500/20 hover:bg-red-500 text-white rounded-xl md:rounded-2xl transition-all border border-red-500/50">
              <RefreshCcw size={16} />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".xlsx, .xls" className="hidden" />
          </div>
        </div>

        {/* Form Tambah Petugas */}
        {showAddForm && (
          <div className="mb-8 p-6 md:p-8 bg-white/10 backdrop-blur-md rounded-[25px] md:rounded-[35px] border border-white/20 shadow-2xl">
            <form onSubmit={handleAddPerson} className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
              <div className="relative group shrink-0 cursor-pointer" onClick={() => addPhotoRef.current?.click()}>
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-blue-500 overflow-hidden bg-black/40">
                  <img src={newPerson.foto} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <Camera size={20} />
                </div>
                <input type="file" ref={addPhotoRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'add')} />
              </div>
              
              <div className="flex-1 w-full flex flex-col gap-4">
                <input required className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 md:py-4 outline-none focus:border-blue-500 text-sm md:text-base text-white placeholder:text-white/20" placeholder="Nama Petugas" value={newPerson.nama} onChange={(e) => setNewPerson({...newPerson, nama: e.target.value})} />
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="number" className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-3 md:py-4 outline-none focus:border-blue-500 text-sm md:text-base text-white placeholder:text-white/20" placeholder="Tunggakan" value={newPerson.tunggakan} onChange={(e) => setNewPerson({...newPerson, tunggakan: parseInt(e.target.value) || 0})} />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 py-3 md:py-4 px-8 rounded-xl font-black shadow-lg text-xs md:text-sm">SIMPAN</button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Container Tabel */}
        <div className="bg-black/30 backdrop-blur-xl rounded-[25px] md:rounded-[40px] border border-white/10 shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left md:min-w-[600px]">
              <thead>
                <tr className="text-white/40 text-[10px] md:text-[11px] bg-white/5">
                  <th className="px-6 md:px-10 py-4 md:py-6">Petugas</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-center">Tunggakan (Asc)</th>
                  <th className="px-6 md:px-10 py-4 md:py-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sortedSurveyors.map((s) => (
                  <tr key={s.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-6 md:px-10 py-4 md:py-5">
                      <div className="flex items-center gap-3 md:gap-5">
                        <div className="relative group w-10 h-10 md:w-12 md:h-12 shrink-0">
                          <img src={editingId === s.id ? editForm.foto : s.foto} className="w-full h-full object-cover rounded-full" alt="" />
                          {editingId === s.id && (
                            <label className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center cursor-pointer">
                              <Camera size={12} /><input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'edit')} />
                            </label>
                          )}
                        </div>
                        {editingId === s.id ? (
                          <input className="bg-black/60 border border-blue-500 rounded-lg px-3 py-1 w-full text-white text-sm" value={editForm.nama} onChange={(e) => setEditForm({...editForm, nama: e.target.value})} />
                        ) : (
                          <span className="font-bold text-sm md:text-base">{s.nama}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 md:px-10 py-4 md:py-5 text-center">
                      {editingId === s.id ? (
                        <input type="number" className="bg-black/60 border border-blue-500 rounded-lg px-2 py-1 w-16 md:w-24 text-center text-sm" value={editForm.tunggakanSekarang} onChange={(e) => setEditForm({...editForm, tunggakanSekarang: parseInt(e.target.value) || 0})} />
                      ) : (
                        <span className="text-xl md:text-2xl font-black text-blue-400">{s.tunggakanSekarang}</span>
                      )}
                    </td>
                    <td className="px-6 md:px-10 py-4 md:py-5">
                      <div className="flex justify-end gap-1 md:gap-2">
                        {editingId === s.id ? (
                          <button onClick={() => saveEdit(s.id)} className="p-2 md:p-3 bg-green-500 text-white rounded-lg md:rounded-xl"><Save size={16} /></button>
                        ) : (
                          <>
                            <button onClick={() => { setEditingId(s.id); setEditForm({ nama: s.nama, tunggakanSekarang: s.tunggakanSekarang, foto: s.foto }); }} className="p-2 md:p-3 bg-white/5 text-yellow-500 rounded-lg md:rounded-xl hover:bg-yellow-500 hover:text-black transition-all"><Edit2 size={16} /></button>
                            <button onClick={() => { if(confirm(`Hapus?`)) updateData(surveyors.filter(p => p.id !== s.id)) }} className="p-2 md:p-3 bg-white/5 text-red-500 rounded-lg md:rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}