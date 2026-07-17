import styled from "styled-components";

export const ToDo = styled.li`
  display: flex;
  gap: 10px;
  justify-content: space-between;
  align-items: center;
  color: #000;

  p {
    max-width: 400px;
    text-wrap: wrap;
    color: #000;
  }

  input:checked ~ p {
    text-decoration: line-through;
  }
`;
export const DeleteBtn = styled.button`
  border: 1px solid rgb(0, 0, 0);
  border-radius: 10%;
  background: transparent;
  color: rgb(0, 0, 0);

  &:focus,
  &:hover {
    border: 1px solid #000000;
    color: #aca4a4;
  }
`;