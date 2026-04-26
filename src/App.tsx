import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Добро пожаловать</h1>
        <p className="text-xl text-blue-100 mb-8">Проект создан с Vite + React + Redux + TypeScript + Tailwind</p>
        <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Начать
        </button>
      </div>
    </div>
  )
}

export default App

