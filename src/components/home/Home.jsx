import React from "react";
import "./Home.scss";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setTodos } from "../../redux/todoSlice";
import { addToDone, removeFromDone } from "../../redux/doneSlice";
import { incrementPoints, decrementPoints } from "../../redux/pointsSlice";

const API_URL = "https://68916c9b447ff4f11fbc8524.mockapi.io/todo/Commenta";

export const fetchTodos = () => async (dispatch) => {
  const response = await axios.get(API_URL);
  dispatch(setTodos(response.data));
};

const Home = () => {
  const { todos } = useSelector((state) => state.todo);
  const { done } = useSelector((state) => state.done);
  const { points } = useSelector((state) => state.points);
  const dispatch = useDispatch();

  const handleDone = (todo) => {
    dispatch(addToDone(todo));
    dispatch(incrementPoints());
  };

  const handleDelete = (doneItem) => {
    dispatch(removeFromDone(doneItem.id));
    dispatch(decrementPoints());
  };

  return (
    <section id="home">
      <div className="container">
        <div className="home">
          <div className="home--text">
            <h2>Get random task</h2>
            <p>Select category</p>
            <button onClick={() => dispatch(fetchTodos())}>Get </button>
            <h2> Your points: {points}</h2>
          </div>
          <div className="home--todo">
            <h2>Todo</h2>
            <div>
              {todos.map((todo) => (
                <div key={todo.id} className="home--todo__list">
                  <div>
                    <h3>{todo.name}</h3>
                    <p>{todo.comment}</p>
                  </div>
                  <button onClick={() => handleDone(todo)}>Done</button>

                  <button>Cancel</button>
                </div>
              ))}
            </div>
          </div>
          <div className="home--done">
            <h2>Done</h2>
            <div>
              {done.map((done) => (
                <div key={done.id} className="home--done__list">
                  <div>
                    <h3>{done.name}</h3>
                    <p>{done.comment}</p>
                  </div>
                  <button onClick={() => handleDelete(done)}>DELETE</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
