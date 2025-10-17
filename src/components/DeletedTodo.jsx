import React, { useEffect, useState } from "react";
import { DeletedTodoStyle } from "./DeletedTodoStyle";
import axios from "axios";
import { toast } from "react-toastify";

const DeletedTodo = () => {
  const [deletedTodos, setDeletedTodos] = useState([]);
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );

  const getDeletedTodos = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/all-trash-content`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      setDeletedTodos(res?.data?.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Could not fetch deleted tasks");
    }
  };

  useEffect(() => {
    getDeletedTodos;
  }, []);

  const handlePermanentDelete = async (todoId) => {
    try {
      const res = await axios.delete(`${BaseUrl}/delete-content/${todoId}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      toast.success(res?.data?.message || "Task deleted permanently");

      setDeletedTodos((prev) => prev.filter((t) => t._id !== todoId));
    } catch (err) {
      console.log(err);
      toast.error("Failed to deleted permanently");
    }
  };

  return (
    <DeletedTodoStyle>
      <div className="deletedTodo">
        <h2>Deleted Tasks</h2>
        {deletedTodos.length === 0 ? (
          <p>No deleted tasks yet</p>
        ) : (
          <div className="deletedTodocontent">
            {deletedTodos.map((item) => (
              <div className="deletedTodoItem" key={item._id}>
                <h3>{item.title}</h3>
                <p>{item.content}</p>
                <button onClick={() => handlePermanentDelete(item._id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DeletedTodoStyle>
  );
};

export default DeletedTodo;
