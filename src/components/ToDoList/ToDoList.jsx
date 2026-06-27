import { ToDo, DeleteBtn } from './ToDoList.styled'
 
export default function ToDoList({ toDos, onDeleteToDo, onChecked }) {
  return (
    <ul>
      {toDos.map(({ id, text, completed }) => {
        return (
          <ToDo key={id}>
            <input type="checkbox" defaultChecked={!!completed} onChange={(e) => onChecked(id, e.currentTarget.checked)} />
            <p>{text}</p>
            <DeleteBtn type="button" onClick={() => onDeleteToDo(id)}>X</DeleteBtn>
          </ToDo>
        );
      })}
    </ul>
  );
}