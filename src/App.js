
import "./styles.css"
import { BrowserRouter as Router , Routes, Route  } from 'react-router-dom';
import Tableta from './components/TableNew';
import PokemonDetail from './components/PokemonDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"element={<Tableta/>}/>
        <Route path="/pokemon/:name"element={<PokemonDetail/>}/>
      </Routes>
    </Router>
      
  );
}

export default App;
