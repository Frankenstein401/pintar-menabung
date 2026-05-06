import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Modal from '../components/Modal'
import api from '../services/api'

const emptyForm = { name: '', icon: '', type: 'EXPENSE' }

function Category() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories')
      setCategories(data.data || [])
    } catch {
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCategories() }, [])

  const openCreate = () => { setForm(emptyForm); setError(''); setModal('create') }
  const openEdit = (cat) => { setSelected(cat); setForm({ name: cat.name, icon: cat.icon, type: cat.type }); setError(''); setModal('edit') }
  const openDelete = (cat) => { setSelected(cat); setModal('delete') }
  const closeModal = () => { setModal(null); setSelected(null); setError('') }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleCreate = async (e) => {
    e.preventDefault(); setSubmitting(true); setError('')
    try {
      await api.post('/categories', form)
      await fetchCategories(); closeModal()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan')
    } finally { setSubmitting(false) }
  }

  const handleUpdate = async (e) => {
    e.preventDefault(); setSubmitting(true); setError('')
    try {
      await api.put(`/categories/${selected.id}`, form)
      await fetchCategories(); closeModal()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memperbarui')
    } finally { setSubmitting(false) }
  }

  const handleDelete = async () => {
    setSubmitting(true)
    try {
      await api.delete(`/categories/${selected.id}`)
      await fetchCategories(); closeModal()
    } catch { closeModal() }
    finally { setSubmitting(false) }
  }

  const expense = categories.filter(c => c.type === 'EXPENSE').length
  const income = categories.filter(c => c.type === 'INCOME').length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Kategori</h1>
            <p className="text-sm text-gray-500 mt-0.5">Kelola kategori pengeluaran dan pemasukan</p>
          </div>
          <button
            onClick={openCreate}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="text-lg leading-none">+</span> Tambah Kategori
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
            <div className="text-2xl font-bold text-gray-800">{categories.length}</div>
            <div className="text-xs text-gray-500 mt-0.5">Total Kategori</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
            <div className="text-2xl font-bold text-red-500">{expense}</div>
            <div className="text-xs text-gray-500 mt-0.5">Pengeluaran</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
            <div className="text-2xl font-bold text-emerald-600">{income}</div>
            <div className="text-xs text-gray-500 mt-0.5">Pemasukan</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="py-20 text-center">
              <div className="text-gray-300 text-4xl mb-3">⏳</div>
              <p className="text-gray-400 text-sm">Memuat data...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-gray-200 text-5xl mb-3">📂</div>
              <p className="text-gray-400 text-sm font-medium">Belum ada kategori</p>
              <p className="text-gray-400 text-xs mt-1">Klik tombol tambah untuk memulai</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Icon</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tipe</th>
                  <th className="px-6 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-medium text-gray-800">{cat.name}</td>
                    <td className="px-6 py-4 text-gray-500">{cat.icon}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        cat.type === 'INCOME'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {cat.type === 'INCOME' ? '↑ Pemasukan' : '↓ Pengeluaran'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(cat)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => openDelete(cat)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {(modal === 'create' || modal === 'edit') && (
        <Modal title={modal === 'create' ? 'Tambah Kategori' : 'Edit Kategori'} onClose={closeModal}>
          <form onSubmit={modal === 'create' ? handleCreate : handleUpdate} className="flex flex-col gap-4">
            {error && <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-2.5 rounded-xl">{error}</div>}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama</label>
              <input
                name="name" value={form.name} onChange={handleChange} required
                placeholder="cth. Makan & Minum"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Icon</label>
              <input
                name="icon" value={form.icon} onChange={handleChange} required
                placeholder="cth. 🍔 atau food"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Tipe</label>
              <select
                name="type" value={form.type} onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              >
                <option value="EXPENSE">↓ Pengeluaran</option>
                <option value="INCOME">↑ Pemasukan</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={closeModal}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                Batal
              </button>
              <button type="submit" disabled={submitting}
                className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-60">
                {submitting ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modal === 'delete' && (
        <Modal title="Hapus Kategori" onClose={closeModal}>
          <div className="text-center py-2">
            <div className="text-5xl mb-4">🗑️</div>
            <p className="text-gray-700 font-medium mb-1">Hapus "{selected?.name}"?</p>
            <p className="text-gray-400 text-sm mb-6">Tindakan ini tidak bisa dibatalkan.</p>
            <div className="flex gap-2">
              <button onClick={closeModal}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                Batal
              </button>
              <button onClick={handleDelete} disabled={submitting}
                className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors disabled:opacity-60">
                {submitting ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Category
