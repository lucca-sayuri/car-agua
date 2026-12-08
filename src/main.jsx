import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home/Home";
import Info from "./pages/Info/Info";
import Login from "./pages/Login/Login";
import Mural from "./pages/Mural/Mural";
import News from "./pages/News/News";
import Register from "./pages/Register/Register";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import PostPage from "./pages/PostPage/PostPage";
import Profile from "./pages/Profile/Profile";
import "./index.css";
import CenteredLayout from "./layouts/CenteredLayout/CenteredLayout";
import RecoverPassword from "./pages/RecoverPassword/RecoverPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import ModerationPanel from "./pages/Moderation/ModerationPanel";
import Weather from "./pages/Weather/Weather"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<CenteredLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/info/:infoTab" element={<Info />} />
            <Route path="/login" element={<Login />} />
            <Route path="/mural">
              <Route index element={<Mural />} />
              <Route path=":postid" element={<PostPage />} />
            </Route>
            <Route path="/noticias" element={<News />} />
            <Route path="/cadastro" element={<Register />} />
            <Route path="/perfil/:userid" element={<Profile />} />
            <Route path="/recuperar-senha" element={<RecoverPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/moderacao" element={<ModerationPanel />} />
            <Route path="/clima" element={<Weather />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);