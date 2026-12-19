import './App.css'
import {Link, Route, Routes} from "react-router";
import VehicleListePage from "./pages/VehicleListePage.tsx";
import VehicleDetailPage from "./pages/VehicleDetailPage.tsx";


function App() {
    return (
        <>
            <header>
                <Link to="/">🚗 Autopartage</Link>
            </header>
            <main>
                <Routes>
                    <Route path="/" element={<VehicleListePage/>}/>
                    <Route path="/vehicles/:id" element={<VehicleDetailPage/>}/>
                    <Route path="*" element={<p>Page introuvable</p>}/>
                </Routes>
            </main>
        </>
    )
}

export default App