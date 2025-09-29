import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Provider } from "react-redux"
import Navbar from "./components/Navbar.jsx"
import Body from "./components/Body.jsx"
import Login from "./components/login.jsx"
import Profile from "./components/Profile.jsx"
import appStore from "./utils/appStore"
import Feed from "./components/Feed.jsx"
import Connections from "./components/Connections.jsx"
import Request from "./components/Request.jsx"

function App() {

  return (
    <>
      <Provider store={appStore}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body />}>
             <Route path="/" element={<Feed />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
               <Route path="/connections" element={<Connections />} />
                <Route path="/requests" element={<Request />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App
