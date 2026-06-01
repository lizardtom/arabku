function HasilAkhir({ benar, total, xp, onUlangi }) {
  const akurasi = Math.round((benar / total) * 100)
  const emoji = akurasi >= 80 ? '🏆' : akurasi >= 60 ? '👍' : '📚'
  const pesan = akurasi >= 80 ? 'Luar biasa!' : akurasi >= 60 ? 'Kerja bagus!' : 'Terus belajar!'

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{pesan}</h2>
      <p className="text-gray-400 text-sm mb-6">Pelajaran selesai</p>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-2xl font-bold text-gray-800">{benar}/{total}</p>
          <p className="text-xs text-gray-400 mt-1">Benar</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-2xl font-bold text-amber-500">{xp}</p>
          <p className="text-xs text-gray-400 mt-1">XP</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-2xl font-bold text-purple-600">{akurasi}%</p>
          <p className="text-xs text-gray-400 mt-1">Akurasi</p>
        </div>
      </div>

      <button
        onClick={onUlangi}
        className="w-full bg-purple-600 text-white rounded-xl py-3 font-semibold hover:bg-purple-700 transition-colors"
      >
        Ulangi Pelajaran
      </button>
    </div>
  )
}

export default HasilAkhir