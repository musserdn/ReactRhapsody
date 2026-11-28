
import { Outlet, useLocation } from 'react-router-dom';
import NavTabs from './components/NavTabs';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    return (
        <div className="app-shell">
            <a className="skip-link" href="#main-content">Skip to content</a>
            <NavTabs />
            {isHomePage && <Header />}
            <main className="app-main" id="main-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default App;
