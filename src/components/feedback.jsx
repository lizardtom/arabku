function Feedback({ benar, jawaban, onLanjut }) {
  return (
    <div className={`mt-4 rounded-xl p-4 ${benar ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
      <p className={`font-semibold text-sm mb-1 ${benar ? 'text-green-700' : 'text-red-700'}`}>
        {benar ? '✓ Benar!' : '✗ Kurang tepat'}
      </p>
      <p className={`text-sm mb-3 ${benar ? 'text-green-600' : 'text-red-600'}`}>
        {benar ? 'Bagus sekali, terus semangat!' : `Jawaban yang benar: ${jawaban}`}
      </p>
      <button
        onClick={onLanjut}
        className="w-full bg-purple-600 text-white rounded-xl py-3 text-sm font-semibold hover:bg-purple-700 transition-colors"
      >
        Lanjut →
      </button>
    </div>
  )
}

export default Feedback