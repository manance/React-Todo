function Diary ({id, title, body, date, onDelete}) {
    return (
        <label>
            <h1>{title}</h1>
            <p>{body}</p>
            <p>{date}</p>
            <button onClick={() => onDelete(id)}>Dzēst</button>
        </label>
    );
}
export default Diary;