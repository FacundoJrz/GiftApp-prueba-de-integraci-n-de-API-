import { Gif } from "./Gif"

export const GridGifs = ({ gif }) => {

    return (
        <div className="grid-gifs">
            {
                gif.map((gif, index) => (
                    <Gif key={gif.id} gif={gif} index={index} />
                    ))
            }
        </div>

    )
}