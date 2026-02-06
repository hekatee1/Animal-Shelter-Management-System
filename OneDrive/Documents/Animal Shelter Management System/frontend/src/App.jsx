import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Animals from './pages/Animals.jsx';
import AnimalDetail from './pages/AnimalDetail.jsx';
import Adopt from './pages/Adopt.jsx';
import Donate from './pages/Donate.jsx';
import Volunteer from './pages/Volunteer.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';
import StoryDetail from './pages/StoryDetail.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import AdminOverview from './pages/admin/AdminOverview.jsx';
import AdminAnimals from './pages/admin/AdminAnimals.jsx';
import AdminAdoptions from './pages/admin/AdminAdoptions.jsx';
import AdminDonations from './pages/admin/AdminDonations.jsx';
import AdminVolunteers from './pages/admin/AdminVolunteers.jsx';
import AdminContent from './pages/admin/AdminContent.jsx';
import AdminMessages from './pages/admin/AdminMessages.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="animals" element={<Animals />} />
        <Route path="animals/:id" element={<AnimalDetail />} />
        <Route path="adopt" element={<Adopt />} />
        <Route path="donate" element={<Donate />} />
        <Route path="volunteer" element={<Volunteer />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="stories/:slug" element={<StoryDetail />} />
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="animals" element={<AdminAnimals />} />
            <Route path="adoptions" element={<AdminAdoptions />} />
            <Route path="donations" element={<AdminDonations />} />
            <Route path="volunteers" element={<AdminVolunteers />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="messages" element={<AdminMessages />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
