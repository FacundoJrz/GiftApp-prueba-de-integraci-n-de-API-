import { useState } from "react"

export const useSearchGifs = () => {
    const [inputValue, setImputValue] = useState("")
    const [gif, setGif] = useState([])
    const [cargando, setCargando] = useState(false)

    const captureInput = (e) => {
    const value = e.target.value
    setImputValue(value)

}
const getGifs = async (query) => {
        const url = `https://api.giphy.com/v1/gifs/search?api_key=ZDZH7rLeE6sRfClvZnNqSOyzmz3LcAQz&q=${query}`
        setCargando(true)
        const response =  await fetch(url)
        const data = await response.json()
        setCargando(false)
        return data.data;
}
const onSubmit = async(e) => {
    e.preventDefault()
    const gifs = await getGifs(inputValue)
    setGif(gifs) 
    }
    
    
    return { 
        inputValue,
        captureInput,
        onSubmit,
        gif,
        cargando
    }
}