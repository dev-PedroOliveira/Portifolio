import { Navigate, Route, Routes, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollManager from "./components/ScrollManager";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Projects from "./pages/Projects";

// Old project pages now live as blocks on the projects page.
function ProjectRedirect() {
  const { slug } = useParams();
  const id = slug === "atlas-anatomico-3d" ? "morfos-3d" : slug;
  return <Navigate replace to={`/projects#${id}`} />;
}

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="experience" element={<Experience />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectRedirect />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      </Routes>
      {/* After the routes, so the new page is already in place when it scrolls. */}
      <ScrollManager />
    </>
  );
}
