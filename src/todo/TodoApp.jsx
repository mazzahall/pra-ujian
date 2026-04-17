import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { tambahTugas, hapusSemua } from "./todoSlice";

const TodoApp = () => {
  const dispatch = useDispatch();
  const listTugas = useSelector((state) => state.todo.listTugas);

  return (
    <div>
      <h1>Daftar Tugas</h1>

      <ul>
        {listTugas.map((tugas, index) => (
          <li key={index}>{tugas}</li>
        ))}
      </ul>

      <button onClick={() => dispatch(tambahTugas("Belajar React"))}>
        Tambah Tugas Belajar
      </button>

      <button onClick={() => dispatch(hapusSemua())}>
        Bersihkan Semua
      </button>
    </div>
  );
};

export default TodoApp;