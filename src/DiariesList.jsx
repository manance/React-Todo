function Diary ({title, body, date}) {
    return (
        <label>
            <h1>{title}</h1>
            <p>{body}</p>
            <p>{date}</p>
        </label>
    );
}
export default Diary;