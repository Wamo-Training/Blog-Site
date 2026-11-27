import { Routes, Route } from "react-router";
import PostsPage from "./pages/PostsPage";
import PostDetail from "./pages/PostDetail";
import AuthPage from "./pages/AuthPage";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PostsPage />} />
      <Route path="/posts/:id" element={<PostDetail />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/create-post"
        element={
          <ProtectedRoute>
            <CreatePost />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-post/:id"
        element={
          <ProtectedRoute>
            <EditPost />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
