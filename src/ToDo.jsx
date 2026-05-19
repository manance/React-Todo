import {useState} from 'react';

function ToDo({task, completed, id, onDelete, onToggle, onEdit}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(task);
    function handleSubmit(event) {
        event.preventDefault();
        onEdit(id, editValue);
        setIsEditing(false);
    }
    if (isEditing) {
        return (
            <article>
                <form onSubmit={handleSubmit}>
                    <input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        autoFocus
                    />
                    <button type="submit">Saglabāt</button>
                    <button type="button" onClick={() => setIsEditing(false)}>Atcelt</button>
                </form>
            </article>
        );
    }

    return (
        <article>{task}
            <input type="checkbox" checked={completed} onChange={() => onToggle(id)} />
            <button onClick={() => setIsEditing(true)}>Labot</button>
            <button onClick={() => onDelete(id)}>Dzēst</button>
        </article>
    );

}
export default ToDo;