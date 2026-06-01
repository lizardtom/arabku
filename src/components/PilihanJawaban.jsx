function PilihanJawaban({ pilihan, onPilih, dipilih, jawaban }) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-6">
      {pilihan.map((item) => {
        let style = 'bg-white border border-gray-200 text-gray-700 hover:border-purple-400 hover:bg-purple-50'
        if (dipilih) {
          if (item === jawaban) {
            style = 'bg-green-50 border-2 border-green-500 text-green-800'
          } else if (item === dipilih) {
            style = 'bg-red-50 border-2 border-red-400 text-red-700'
          } else {
            style = 'bg-white border border-gray-200 text-gray-400'
          }
        }
        return (
          <button
            key={item}
            onClick={() => !dipilih && onPilih(item)}
            className={`${style} rounded-xl p-4 text-sm font-medium transition-all duration-150`}
          >
            {item}
          </button>
        )
      })}
    </div>
  )
}

export default PilihanJawaban