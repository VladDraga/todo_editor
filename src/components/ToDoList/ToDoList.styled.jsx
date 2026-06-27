import styled from "styled-components";

export const ToDo = styled.li`
  display: flex;
  gap: 10px;
  justify-content: space-between;
  align-items: center;
  color: rgb(255, 255, 255);

  p {
    max-width: 400px;
    text-wrap: wrap;
    color: rgb(255, 255, 255);
  }

  input:checked ~ p {
    text-decoration: line-through;
  }
`;
export const DeleteBtn = styled.button`
  border: 1px solid rgb(255, 255, 255);
  border-radius: 10%;
  background: transparent;
  color: rgb(255, 255, 255);

  &:focus,
  &:hover {
    border: 1px solid #917575;
    color: #917575;
  }
`;