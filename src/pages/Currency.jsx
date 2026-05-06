import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Modal from '../components/Modal'
import api from '../services/api'

const emptyForm = { name: '', symbol: '', code: '' }

function Currency() {
  const [currencies, setCurrencies] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchCurrencies = async () => {
    try {
      const { data } = await api.get('/currencies')
      setCurrencies(data.data?.currencies || [])
    } catch {
      setCurrencies([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCurrencies() }, [])

  const openCreate = () => { setForm(emptyForm); setError(''); setModal('create') }
  const openEdit = (cur) => { setSelected(cur); setForm({ name: cur.name, symbol: cur.symbol, code: cur.code }); setError(''); setModal('edit') }
  const openDelete = (cur) => { setSelected(cur); setModal('delete') }
  const closeModal = () => { setModal(null); setSelected(null); setError('') }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleCreate = async (e) => {
    e.preventDefault(); setSubmitting(true); setError('')
    try {
      await api.post('/currencies', form)
      await fetchCurrencies(); closeModal()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan')
    } finally { setSubmitting(false) }
  }

  const handleUpdate = async (e) => {
    e.preventDefault(); setSubmitting(true); setError('')
    try {
      await api.put(`/currencies/${selected.id}`, form)
      await fetchCurrencies(); closeModal()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memperbarui')
    } finally { setSubmitting(false) }
  }

  const handleDelete = async () => {
    setSubmitting(true)
    try {
      await api.delete(`/currencies/${selected.id}`)
      await fetchCurrencies(); closeModal()
    } catch { closeModal() }
    finally { setSubmitting(false) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Mata Uang</h1>
            <p className="text-sm text-gray-500 mt-0.5">Kelola mata uang yang tersedia</p>
          </div>
          <button
            onClick={openCreate}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="text-lg leading-none">+</span> Tambah Mata Uang
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl">💱</div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{currencies.length}</div>
              <div className="text-xs text-gray-500">Mata Uang Tersedia</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="py-20 text-center">
              <div className="text-gray-300 text-4xl mb-3">⏳</div>
              <p className="text-gray-400 text-sm">Memuat data...</p>
            </div>
          ) : currencies.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-gray-200 text-5xl mb-3">💰</div>
              <p className="text-gray-400 text-sm font-medium">Belum ada mata uang</p>
              <p className="text-gray-400 text-xs mt-1">Klik tombol tambah untuk memulai</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Simbol</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Kode</th>
                  <th className="px-6 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currencies.map((cur) => (
                  <tr key={cur.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-medium text-gray-800">{cur.name}</td>
                    <td className="px-6 py-4 text-gray-500 font-mono">{cur.symbol}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 font-mono">
                        {cur.code}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(cur)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => openDelete(cur)}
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
        <Modal title={modal === 'create' ? 'Tambah Mata Uang' : 'Edit Mata Uang'} onClose={closeModal}>
          <form onSubmit={modal === 'create' ? handleCreate : handleUpdate} className="flex flex-col gap-4">
            {error && <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-2.5 rounded-xl">{error}</div>}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama</label>
              <input
                name="name" value={form.name} onChange={handleChange} required
                placeholder="cth. Rupiah"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Simbol</label>
              <input
                name="symbol" value={form.symbol} onChange={handleChange} required
                placeholder="cth. Rp"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Kode</label>
              <input
                name="code" value={form.code} onChange={handleChange} required
                placeholder="cth. IDR"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent uppercase"
              />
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
        <Modal title="Hapus Mata Uang" onClose={closeModal}>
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

export default Currency
