import { Buscador } from "./Buscador"
import { GridGifs } from "./GridGifs"
import { useSearchGifs } from "./useSearchGifs"


function App() {
    useSearchGifs()
    const { inputValue, captureInput, onSubmit, gif, cargando } = useSearchGifs()

  return (
    
        <div className="App">
          <Buscador inputValue={inputValue} captureInput={captureInput} onSubmit={onSubmit} />
          {
            cargando ? <h2>Cargando...</h2> : <GridGifs gif={gif} />
          }

        </div>
        

  )
}

export default App