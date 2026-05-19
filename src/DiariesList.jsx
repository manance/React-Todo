import {useState} from 'react'

function Diary ({id, title, body, date, onDelete, onEdit}) {

    const [isEditing, setIsEditing] = useState(false);
    const [headingValue, setHeadingValue] = useState(title);
    const [bodyValue, setBodyValue] = useState(body);

    function handleSubmit(event) {
        event.preventDefault();
        onEdit(id, headingValue, bodyValue);
        setIsEditing(false);
    }

    if(isEditing){
        return (
            <article>
                <form onSubmit={handleSubmit}>
                    <input value={headingValue} onChange={a => setHeadingValue(a.target.value)}/>
                    <input value={bodyValue} onChange={a => setBodyValue(a.target.value)}/>
                    <button type="submit">Saglabāt</button>
                    <button onClick={() => setIsEditing(false)}>Atcelt</button>
                </form>
            </article>
        );
    }
    return (
        <label>
            <h1>{title}</h1>
            <p>{body}</p>
            <p>{date}</p>
            <button onClick={() => setIsEditing(true)}>Labot</button>
            <button onClick={() => onDelete(id)}>Dzēst</button>
        </label>
    );
}
export default Diary;