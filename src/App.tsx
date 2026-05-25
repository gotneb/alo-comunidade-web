import { Routes, Route, Navigate } from "react-router-dom"
import LoginPage from "@/pages/LoginPage"
import SignupPage from "@/pages/SignupPage"
import HomePage from "@/pages/HomePage"
import PostDetailPage from "@/pages/PostDetailPage"

export const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/cadastro" element={<SignupPage />} />
    <Route path="/home" element={<HomePage />} />
    <Route path="/posts/:id" element={<PostDetailPage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
)

export default App
