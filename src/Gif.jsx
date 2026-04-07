import {animate, delay, motion, scale, useInView} from "framer-motion"
import { useRef } from "react"

const variant = {
    initial: { opacity: 0, scale: 0 },
    animate: ({ index }) =>({
        opacity: 1,
        scale: 1,
        transition: {
            duration: 1,
            delay: index * 0.3,
        }
    })
}

export const Gif = ({ gif, index }) => {
    const ref = useRef(null)
    const view = useInView(ref, { once: true })
    return (
    <div>
        <motion.img
            className="gif"
            src={gif.images.original.url}
            alt={gif.title}
            variants={variant}
            custom={{index}}
            initial= "initial"
            ref={ref}
            animate= {view ? "animate" : ""}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        />
    </div>
)
}