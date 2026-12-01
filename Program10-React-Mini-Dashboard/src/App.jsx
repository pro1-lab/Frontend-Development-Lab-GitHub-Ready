import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar />
        <Content />
      </div>
    </>
  );
}
