import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home/HomePage";
import AppLayout from "./pages/Layout/AppLayout";

// 홈페이지 (/)
// 로그인 페이지 (/login)
// 나의 책 (/mylist)
function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  );
}

export default App;
