import { Routes, Route } from 'react-router-dom'
import UploadPage from './pages/UploadPage'
import ListenPage from './pages/ListenPage'

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/listen/:id" element={<ListenPage />} />
      </Routes>
    </div>
  )
}

export default App
