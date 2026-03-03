"use client";
import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import { 
  Trash2, Edit2, Save, FileSpreadsheet, 
  Plus, RefreshCcw, Camera 
} from 'lucide-react';
import { Poppins } from 'next/font/google';
import { initialSurveyors } from '../lib/data'; 

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

export default function AdminDashboard() {
  const [surveyors, setSurveyors] = useState<any[]>(initialSurveyors);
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
    }
  }, []);

  const updateData = (newData: any[]) => {
    setSurveyors(newData);
    localStorage.setItem('leaderboard_data', JSON.stringify(newData));
  };

  // --- FUNGSI IMPORT EXCEL ---
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const formattedData = data.map((item: any, index: number) => ({
          id: Date.now() + index,
          nama: (item.Nama || item.nama || "Tanpa Nama").trim(),
          tunggakanSekarang: parseInt(item.Tunggakan || item.tunggakan || 0),
          foto: "/placeholder-user.png" 
        }));

        if (formattedData.length > 0) {
          updateData(formattedData);
          alert(`Berhasil mengimpor ${formattedData.length} data!`);
        }
      } catch (err) {
        alert("Gagal membaca file Excel. Pastikan format kolom benar (Nama & Tunggakan).");
      }
    };
    reader.readAsBinaryString(file);
    // Reset value input agar bisa upload file yang sama berkali-kali jika perlu
    e.target.value = '';
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'add' | 'edit') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (type === 'add') {
          setNewPerson({ ...newPerson, foto: base64String });
        } else {
          setEditForm({ ...editForm, foto: base64String });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPerson.nama) return;
    const personToAdd = {
      id: Date.now(),
      nama: newPerson.nama.trim(),
      tunggakanSekarang: newPerson.tunggakan,
      foto: newPerson.foto
    };
    updateData([personToAdd, ...surveyors]);
    setNewPerson({ nama: '', tunggakan: 0, foto: '/placeholder-user.png' });
    setShowAddForm(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Hapus petugas ini?")) {
      updateData(surveyors.filter(s => s.id !== id));
    }
  };

  const startEdit = (s: any) => {
    setEditingId(s.id);
    setEditForm({ nama: s.nama, tunggakanSekarang: s.tunggakanSekarang, foto: s.foto });
  };

  const saveEdit = (id: number) => {
    const newData = surveyors.map(s => s.id === id ? { ...s, ...editForm } : s);
    updateData(newData);
    setEditingId(null);
  };

  if (!mounted) return null;

  return (
    <div className={`${poppins.className} min-h-screen w-full relative text-white flex flex-col p-6 md:p-12`}
      style={{ background: `radial-gradient(circle at center, #006b32 0%, #004d26 60%, #002b16 100%)` }}>
      
      <div className="max-w-6xl mx-auto w-full z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <div className="bg-yellow-500 p-2 rounded-lg text-black"><Edit2 size={24} /></div>
               <h1 className="text-4xl font-black  tracking-tight">Admin Control</h1>
            </div>
            <p className="text-white/60 font-medium">Manajemen Data & Import Excel</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {/* Tombol Tambah Petugas */}
            <button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-4 rounded-2xl font-black transition-all shadow-xl">
              <Plus size={20} /> TAMBAH PETUGAS
            </button>

            {/* Tombol Import Excel (INPUT HIDDEN + BUTTON) */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept=".xlsx, .xls" 
              className="hidden" 
            />
            <button 
              onClick={() => fileInputRef.current?.click()} 
              className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-4 rounded-2xl font-black transition-all shadow-xl"
            >
              <FileSpreadsheet size={20} /> IMPORT EXCEL
            </button>

            {/* Tombol Reset */}
            <button onClick={() => { if(confirm("Reset ke data awal?")) updateData(initialSurveyors) }} className="p-4 bg-red-500/20 hover:bg-red-500 text-white rounded-2xl transition-all border border-red-500/50">
              <RefreshCcw size={20} />
            </button>
          </div>
        </div>

        {/* FORM TAMBAH ORANG */}
        {showAddForm && (
          <div className="mb-8 p-8 bg-white/10 backdrop-blur-md rounded-[30px] border border-white/20 animate-in fade-in slide-in-from-top-4 duration-300">
            <form onSubmit={handleAddPerson} className="flex flex-col md:flex-row gap-6 items-center">
              <div className="relative group shrink-0" onClick={() => addPhotoRef.current?.click()}>
                <div className="w-24 h-24 rounded-full border-4 border-white/20 overflow-hidden bg-black/40">
                  <img src={newPerson.foto} className="w-full h-full object-cover" alt="Preview" />
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera size={24} />
                </div>
                <input type="file" ref={addPhotoRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'add')} />
              </div>
              
              <div className="flex-1 w-full flex flex-col md:flex-row gap-4">
                <input required className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500" placeholder="Nama Petugas..." value={newPerson.nama} onChange={(e) => setNewPerson({...newPerson, nama: e.target.value})} />
                <input type="number" className="w-full md:w-32 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500" placeholder="Tunggakan" value={newPerson.tunggakan} onChange={(e) => setNewPerson({...newPerson, tunggakan: parseInt(e.target.value) || 0})} />
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg">SIMPAN</button>
              </div>
            </form>
          </div>
        )}

        {/* TABEL DATA */}
        <div className="bg-black/30 backdrop-blur-xl rounded-[40px] border border-white/10 shadow-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="text-white/40 text-xs  bg-white/5">
                <th className="px-8 py-5">Foto & Nama</th>
                <th className="px-8 py-5 text-center">Tunggakan</th>
                <th className="px-8 py-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {surveyors.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative group shrink-0">
                        <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden bg-black/20">
                          <img src={editingId === s.id ? editForm.foto : s.foto} className="w-full h-full object-cover" alt={s.nama} />
                        </div>
                        {editingId === s.id && (
                          <label className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera size={16} />
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'edit')} />
                          </label>
                        )}
                      </div>
                      
                      {editingId === s.id ? (
                        <input className="bg-black/40 border border-yellow-500/50 rounded-xl px-4 py-2 w-full text-white" value={editForm.nama} onChange={(e) => setEditForm({...editForm, nama: e.target.value})} />
                      ) : (
                        <span className="text-lg font-bold">{s.nama.trim()}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    {editingId === s.id ? (
                      <input type="number" className="bg-black/40 border border-yellow-500/50 rounded-xl px-4 py-2 w-28 text-white text-center" value={editForm.tunggakanSekarang} onChange={(e) => setEditForm({...editForm, tunggakanSekarang: parseInt(e.target.value) || 0})} />
                    ) : (
                      <span className="text-2xl font-black text-blue-400">{s.tunggakanSekarang} <small className="text-[10px] text-white/40 ">Berkas</small></span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-center">
                    {editingId === s.id ? (
                      <button onClick={() => saveEdit(s.id)} className="p-3 bg-green-500 hover:bg-green-400 text-white rounded-xl transition-all shadow-lg"><Save size={20} /></button>
                    ) : (
                      <div className="flex justify-center gap-2">
                        <button onClick={() => startEdit(s)} className="p-3 bg-white/5 text-yellow-500 rounded-xl border border-white/10 hover:bg-yellow-500 hover:text-black transition-all"><Edit2 size={20} /></button>
                        <button onClick={() => handleDelete(s.id)} className="p-3 bg-white/5 text-red-500 rounded-xl border border-white/10 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}