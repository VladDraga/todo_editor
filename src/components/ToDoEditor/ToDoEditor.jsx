import { Component } from "react";

import { Editor, ToDoInput, Save } from "./ToDoEditor.styled";

class ToDoEditor extends Component {
  state = {
    message: "",
  };

  handleChange = (event) => {
    this.setState({
      message: event.currentTarget.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault()

    this.props.onSubmit(this.state.message)
    
    this.setState({ message: ""})
  }

  render() {
    return (
      <Editor onSubmit={this.handleSubmit}>
        <ToDoInput
          name="message"
          id="message"
          onChange={this.handleChange}
          value={this.state.message}
        ></ToDoInput>
        <Save type="submit">Додати</Save>
      </Editor>
    );
  }
}

export default ToDoEditor;