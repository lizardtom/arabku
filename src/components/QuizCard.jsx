function QuizCard({ arabic, transliteration }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
      <p className="text-xs text-gray-400 uppercase tracking-widest mb-6">
        Apa artinya kata ini?
      </p>
      <p className="text-7xl font-bold text-gray-800 mb-4 leading-loose" dir="rtl">
        {arabic}
      </p>
      <p className="text-gray-400 text-sm">{transliteration}</p>
    </div>
  )
}

export default QuizCard