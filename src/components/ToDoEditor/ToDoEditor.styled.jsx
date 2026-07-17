import styled from "styled-components";

export const Editor = styled.form`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #000;
`

export const ToDoInput = styled.textarea`
    border: 1px solid #777777;
    color: #000;
    resize: none;
    width: 200px;
    height: 25px;
    font-size: 16px;
    border-radius: 5px;
    margin-top: 10px;
    margin-left: 40px;
`

export const Save = styled.button`
    height: 30px;
    margin-left: 10px;
    border: 1px solid #777777;
    border-radius: 5px;
    margin-top: 10px;
    cursor: pointer;
    color: #000;
`