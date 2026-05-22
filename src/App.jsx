import { Routes, Route } from 'react-router';
import { ToastContainer } from 'react-toastify';
import { HomePage, CharacterDetailPage } from './pages';
import { Navbar } from './components/ui';

function App() {
  return (
    <>
      <Navbar />
      <ToastContainer position="bottom-right" />

      <Routes>
        <Route index element={<HomePage />} />
        <Route path="characters/:id" element={<CharacterDetailPage />} />
      </Routes>
    </>
  )
}

export default App
