import { useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "../pages/Dashboard";
import Search from "../pages/Search";
import Bookings from "../pages/Bookings";
import Saved from "../pages/Saved";
import FloatingChatbot from "../components/FloatingChatbot";

export default function Layout() {
  const [page, setPage] = useState("home");

  return (
    <div className="layout">
      <Sidebar page={page} setPage={setPage} />

    <main className="main">
  {page === "home" && <Dashboard goToSearch={() => setPage("search")} />}
  {page === "search" && <Search />}
  {page === "bookings" && <Bookings />}
  {page === "saved" && <Saved />}
</main>
      
      <FloatingChatbot />
    </div>
  );
}