import './App.css'
import Header from './components/Header.jsx'
import ListaTripulacao from './components/ListaTripulacao.jsx'
import CardMembro from './components/CardMembro.jsx'
import FormularioMembro from './components/FormularioMembro.jsx'

const tripulacaoInicial = [
  {id:1, nome: "Monkey D. Luffy", funcao: "Capitão"},
  {id:2, nome: "Roronoa Zoro", funcao: "Espadachim"},
  {id:3, nome: "Nami", funcao: "Navegadora"},
  {id:4, nome: "Usopp", funcao: "Atirador"},
  {id:5, nome: "Sanji", funcao: "Cozinheiro"}
]

function App() {
  const {tripulacao, setTripulacao} = useState(tripulacaoInicial);

  function adicionarMembro(novoMembro) {
    setTripulacao([...tripulacao, novoMembro]);
  }

  return (
      <div>
          <Header total={tripulacao.length}/>
          <FormularioMembro onAdicionar={adicionarMembro}/>
          <ListaTripulacao tripulacao={tripulacao}/>
      </div>

  )
}

export default App
