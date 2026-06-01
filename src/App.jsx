import { useState } from 'react'
import soal from './data/soal'
import QuizCard from './components/QuizCard'
import PilihanJawaban from './components/PilihanJawaban'
import Feedback from './components/Feedback'
import HasilAkhir from './components/HasilAkhir'

function App() {
  const [index, setIndex] = useState(0)
  const [dipilih, setDipilih] = useState(null)
  const [benar, setBenar] = useState(0)
  const [xp, setXp] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const current = soal[index]
  const progress = Math.round((index / soal.length) * 100)

  function handlePilih(item) {
    setDipilih(item)
    if (item === current.jawaban) {
      setBenar(b => b + 1)
      setXp(x => x + 10)
    }
  }

  function handleLanjut() {
    if (index + 1 >= soal.length) {
      setSelesai(true)
    } else {
      setIndex(i => i + 1)
      setDipilih(null)
    }
  }

  function handleUlangi() {
    setIndex(0)
    setDipilih(null)
    setBenar(0)
    setXp(0)
    setSelesai(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-purple-600">ArabKu 🕌</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">
              ⚡ {xp} XP
            </span>
            <span className="text-sm text-gray-400">
              {index + 1}/{soal.length}
            </span>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div
            className="bg-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {selesai ? (
          <HasilAkhir
            benar={benar}
            total={soal.length}
            xp={xp}
            onUlangi={handleUlangi}
          />
        ) : (
          <>
            <QuizCard arabic={current.arabic} transliteration={current.translit} />
            <PilihanJawaban
              pilihan={current.pilihan}
              onPilih={handlePilih}
              dipilih={dipilih}
              jawaban={current.jawaban}
            />
            {dipilih && (
              <Feedback
                benar={dipilih === current.jawaban}
                jawaban={current.jawaban}
                onLanjut={handleLanjut}
              />
            )}
          </>
        )}

      </div>
    </div>
  )
}

export default App