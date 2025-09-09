"use client"
import React, { useEffect, useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_ALL_USERS, GET_ONE_USER } from "../query/user";
import { CREATE_USER } from "../mutations/user";
import "./globals.css";

const Home = () => {
  const { data, loading, error, refetch } = useQuery(GET_ALL_USERS);
  const { data: oneUser, loading: loadingOneUser } = useQuery(GET_ONE_USER, {
    variables: { id: "1" },
  });
  const [newUser] = useMutation(CREATE_USER);

  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [age, setAge] = useState(""); 

  useEffect(() => {
    if (!loading && data) {
      setUsers(data.getAllUsers);
    }
  }, [data, loading]);

  const addUser = (e) => {
    e.preventDefault();
    if (!username.trim() || !age) {
        alert("Please fill in both name and age.");
        return;
    }
    newUser({
      variables: {
        input: { username, age: Number(age) },
      },
    }).then(({ data }) => {
      console.log(data);
      setUsername("");
      setAge("");
      refetch(); 
    });
  };

  if (loading) return <h1 className="text-center text-xl mt-10">Loading...</h1>;
  if (error) return <h1 className="text-center text-xl mt-10 text-red-500">Error 😢</h1>;

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
      
      <div className="bg-[var(--background)] p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm">
        <h2 className="text-2xl font-bold mb-4 text-[var(--foreground)]">Create a New User</h2>
        <form onSubmit={addUser} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Username
            </label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Enter a name"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-md shadow-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Age
            </label>
            <input
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              type="number"
              placeholder="Enter age"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-md shadow-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button 
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-black"
            >
              Create
            </button>
            <button 
              type="button" 
         onClick={() => refetch()}
              className="inline-flex justify-center py-2 px-4 border border-neutral-300 dark:border-neutral-700 shadow-sm text-sm font-medium rounded-md text-[var(--foreground)] bg-[var(--background)] hover:bg-neutral-50 dark:hover:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-black"
            >
              Update user list
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4 text-[var(--foreground)]">User List</h3>
        <div className="space-y-3">
          {users.map((user) => (
            <div 
              className="user p-4 bg-[var(--background)] border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm flex justify-between items-center" 
              key={user.id}
            >
              <p className="text-neutral-800 dark:text-neutral-200">
                <span className="font-bold text-blue-600 dark:text-blue-400">{user.username}</span> - Age: {user.age}
              </p>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">ID: {user.id}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;