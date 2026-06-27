import { nanoid } from "nanoid";

import { Component } from "react";
import initialToDos from "./data/toDo.json";

import  Container  from './components/Container/Container';
import ToDoList from "./components/ToDoList/ToDoList";
import ToDoEditor from "./components/ToDoEditor/ToDoEditor";

class App extends Component {
  state = {
    toDos: initialToDos,
    filter: "",
  };

  addToDo = (text) => {
    const toDo = {
      id: nanoid(),
      text,
      completed: false,
    };

    this.setState(({ toDos }) => ({
      toDos: [...toDos, toDo],
    }));
  };

  deleteToDo = (id) => {
    this.setState((prevState) => ({
      toDos: prevState.toDos.filter((toDo) => toDo.id != id),
    }));
  };

  onChecked = (id, checked) => {
    const updatedToDos = this.state.toDos.map((toDo) => {
      if (toDo.id === id) {
        return { ...toDo, completed: checked };
      }
      return toDo;
    });

    this.setState({
      toDos: updatedToDos
    })
  };

  render() {
    const { toDos } = this.state;

    let totalCompleted = 0;
    toDos.forEach((toDo) => {
      if (toDo.completed == true) totalCompleted += 1;
    });

    return (
      <Container>
        <div>
          <p>Всього задач: {toDos.length}</p>
          <p>Виконано: {totalCompleted}</p>
        </div>
        <ToDoEditor onSubmit={this.addToDo} />
        <ToDoList
          toDos={this.state.toDos}
          onDeleteToDo={this.deleteToDo}
          onChecked={this.onChecked}
        />
      </Container>
    );
  }
}

export default App;
