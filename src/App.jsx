import './App.css'
import UpperCard from './components/Upper/UpperCard';
import LoweCard from './components/Lower/LowerCard';

function App() {

  return (
    <div className='App'>
      <div className="header">
        <p>Paying To</p>
        <p id='homefood'>homefood</p>
      </div>
      <div className="upperCard">
        <UpperCard />
      </div>
      <div className="lowerCard">
        <LoweCard />
        <div className="footer">
          <button>Proceed To Pay</button>
        </div>
      </div>

    </div>
  )
}

export default App
