import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Step1Page1 = lazy(() => import('./pages/Step1Page1'))
const Step1Page2 = lazy(() => import('./pages/Step1Page2'))
const Step2Page1 = lazy(() => import('./pages/Step2Page1'))
const Step2Page2 = lazy(() => import('./pages/Step2Page2'))
const Step3Page1 = lazy(() => import('./pages/Step3Page1'))
const Step3Page2 = lazy(() => import('./pages/Step3Page2'))
const Step4Page1 = lazy(() => import('./pages/Step4Page1'))
const Step4Page2 = lazy(() => import('./pages/Step4Page2'))
const Step5Page1 = lazy(() => import('./pages/Step5Page1'))
const Step5Page2 = lazy(() => import('./pages/Step5Page2'))
const Step6 = lazy(() => import('./pages/Step6'))
const Step7 = lazy(() => import('./pages/Step7'))
const Step8Page1 = lazy(() => import('./pages/Step8Page1'))
const Step8Page2 = lazy(() => import('./pages/Step8Page2'))

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense
        fallback={<div className="flex min-h-screen items-center justify-center">Loading…</div>}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/1" replace />} />
          <Route path="/1" element={<Step1Page1 />} />
          <Route path="/2" element={<Step1Page2 />} />
          <Route path="/3" element={<Home />} />
          <Route path="/4" element={<Step2Page1 />} />
          <Route path="/5" element={<Step2Page2 />} />
          <Route path="/6" element={<Step3Page1 />} />
          <Route path="/7" element={<Step3Page2 />} />
          <Route path="/8" element={<Step4Page1 />} />
          <Route path="/9" element={<Step4Page2 />} />
          <Route path="/10" element={<Step5Page1 />} />
          <Route path="/11" element={<Step5Page2 />} />
          <Route path="/12" element={<Step6 />} />
          <Route path="/13" element={<Step7 />} />
          <Route path="/14" element={<Step8Page1 />} />
          <Route path="/15" element={<Step8Page2 />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
