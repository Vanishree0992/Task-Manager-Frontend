import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-pink-50">
      <Header />
      <main className="flex-grow p-4">
        <Outlet /> {/* Nested route will render here */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
