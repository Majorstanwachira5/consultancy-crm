import React, {useEffect, useState} from 'react'
import api from '../api'
import Nav from '../components/Nav'
import { Upload, Plus, FileText, Link as LinkIcon, Tag, Trash2, Search, Filter } from 'lucide-react';

export default function Resources(){
  const [list,setList] = useState([])
  const [form,setForm] = useState({title:'',type:'pdf',url:'',category:''})
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(()=> load(),[])
  function load(){ api.get('/resources').then(r=>setList(r.data)).catch(()=>{}) }

  function save(){ 
    if(!form.title || !form.url) return;
    api.post('/resources', form).then(()=>{ 
        setForm({title:'',type:'pdf',url:'',category:''}); 
        setIsFormOpen(false);
        load() 
    }) 
  }

  function deleteResource(id) {
      if(window.confirm('Are you sure?')) {
          api.delete(`/resources/${id}`).then(load);
      }
  }

  return (
    <div className='container mx-auto p-6'>
      <Nav/>
      
      <div className="flex justify-between items-center mb-8 mt-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Resources Library</h1>
            <p className="text-gray-500 mt-1">Manage your documents, guides, and external links</p>
        </div>
        <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-green-500/30 transition-all flex items-center gap-2"
        >
            <Plus size={20} />
            Add New Resource
        </button>
      </div>

      {isFormOpen && (
        <div className="mb-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 animate-fade-in-down">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Upload size={20} className="text-green-500"/>
                Upload Resource
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Resource Title</label>
                        <div className="relative">
                            <FileText size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input 
                                placeholder='e.g. Q4 Financial Report' 
                                value={form.title} 
                                onChange={e=>setForm({...form,title:e.target.value})} 
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Resource URL / Path</label>
                        <div className="relative">
                            <LinkIcon size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input 
                                placeholder='https://... or /files/...' 
                                value={form.url} 
                                onChange={e=>setForm({...form,url:e.target.value})} 
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select 
                                value={form.type} 
                                onChange={e=>setForm({...form,type:e.target.value})}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white"
                            >
                                <option value="pdf">PDF Document</option>
                                <option value="doc">Word Document</option>
                                <option value="link">External Link</option>
                                <option value="video">Video</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <div className="relative">
                                <Tag size={18} className="absolute left-3 top-3 text-gray-400" />
                                <input 
                                    placeholder='e.g. Finance' 
                                    value={form.category} 
                                    onChange={e=>setForm({...form,category:e.target.value})} 
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-end h-full pb-1">
                        <div className="flex gap-3 w-full">
                            <button onClick={() => setIsFormOpen(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 font-medium transition-colors">
                                Cancel
                            </button>
                            <button onClick={save} className="flex-1 px-4 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium shadow-md transition-colors">
                                Save Resource
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Dropzone visual cue */}
            <div className="mt-6 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="inline-flex p-4 rounded-full bg-white shadow-sm mb-3">
                    <Upload size={24} className="text-green-500" />
                </div>
                <p className="text-gray-600 font-medium">Drag and drop files here</p>
                <p className="text-gray-400 text-sm mt-1">or click to browse from your computer</p>
            </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-4">
            <div className="relative flex-1 max-w-md">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input 
                    placeholder="Search resources..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-green-500"
                />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
                <Filter size={18} />
                Filter
            </button>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {list.map(r=>(
              <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <FileText size={18} />
                        </div>
                        <div>
                            <div className="font-semibold text-gray-800">{r.title}</div>
                            <div className="text-xs text-gray-400 truncate max-w-[200px]">{r.url}</div>
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 uppercase">
                        {r.type}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-sm text-gray-600">
                        <Tag size={14} className="text-gray-400" />
                        {r.category}
                    </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(r.created_at || Date.now()).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                    <button 
                        onClick={() => deleteResource(r.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
                <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                        <div className="flex flex-col items-center gap-3">
                            <div className="p-4 bg-gray-50 rounded-full">
                                <BookOpen size={32} className="text-gray-300" />
                            </div>
                            <p>No resources found. Add one to get started.</p>
                        </div>
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
