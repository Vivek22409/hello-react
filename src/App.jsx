import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Quotes from './pages/Quotes.jsx'
import Quote from './pages/Quote.jsx'
import Topics from './pages/Topics.jsx'
import Topic from './pages/Topic.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Contribute from './pages/Contribute.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import ReadingRoom from './pages/ReadingRoom.jsx'
import Favorites from './pages/Favorites.jsx'
import RequireAuth from './auth/RequireAuth.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="quotes" element={<Quotes />} />
        <Route path="quote/:slug" element={<Quote />} />
        <Route path="topics" element={<Topics />} />
        <Route path="topics/:slug" element={<Topic />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="contribute" element={<Contribute />} />
        <Route path="login" element={<Login />} />
        <Route
          path="reading-room"
          element={
            <RequireAuth>
              <ReadingRoom />
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
