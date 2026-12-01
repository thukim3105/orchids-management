import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./pages/Home";
import { Route, Routes } from "react-router";
import OrchidDetail from "./pages/OrchidDetail";
import Contact from "./pages/Contact";
import MyNavbar from "./components/MyNavbar";
import ThemeProvider from "./contexts/ThemeProvider";
import AuthProvider from "./contexts/AuthProvider";
import Natural from "./pages/Natural";
import Special from "./pages/Special";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import ProfileEdit from "./pages/ProfileEdit";
import FeedbackManagement from "./pages/FeedbackManagement";
import OrchidManagement from "./pages/OrchidManagement";
import AddOrchid from "./pages/AddOrchid";
import EditOrchid from "./pages/EditOrchid";


function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <div className="overflow-x-hidden">
          <MyNavbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail/:id" element={<OrchidDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/naturals" element={<Natural />} />
            <Route path="/special" element={<Special />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/edit" element={<ProfileEdit />} />
            <Route path="/feedback-management" element={<FeedbackManagement />} />
            <Route path="/orchid-management" element={<OrchidManagement />} />
            <Route path="/add-orchid" element={<AddOrchid />} />
            <Route path="/edit-orchid/:id" element={<EditOrchid />} />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </div>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
