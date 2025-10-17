import styled from "styled-components";

export const DeletedTodoStyle = styled.div`
  width: 100%;
  height: 100%;

  .deletedTodo {
    width: 90%;
    height: max-content;
    margin: 20px auto;
    padding: 20px;
    background: var(--main_white);

    h2 {
      margin-bottom: 10px;
      text-align: center;
      color: var(--primary_color_100);
    }

    .deletedTodocontent {
      display: flex;
      gap: 20px;

      .deletedTodoItem {
        width: 30%;
        padding: 15px;
        border: 1px solid var(--main_gray);
        border-radius: 0.3rem;
        box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 150px;

        h3 {
          margin: 0;
          color: var(--primary_color_100);
        }

        p {
          color: var(--main_black);
        }

        button {
          background: var(--main_red);
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;

          &:hover {
            background: var(--over_red);
          }
        }
      }
    }
  }
`;
