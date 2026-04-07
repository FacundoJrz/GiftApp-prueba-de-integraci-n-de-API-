export const Buscador = ({ inputValue, captureInput, onSubmit }) => {
return (
            <form className="form-buscador" onSubmit={onSubmit}>
            <input className="input-buscador" value={inputValue} onChange={captureInput} />
            </form>
)
}