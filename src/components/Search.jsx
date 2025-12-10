import "../styles/Search.css";

const Search = (props) => {
    const {
        value,
        onInput,
    } = props;

    return (
        <form className="search-form"
              onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="search">Поиск</label>
            <input
                id="search"
                placeholder="Найти задачу"
                autoComplete="off"
                type="search"
                onInput={(event) => onInput(event.target.value)}
                value={value}
            />
        </form>
    );
}

export default Search;