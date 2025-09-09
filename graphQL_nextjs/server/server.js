import express from "express";
import cors from "cors";
import { graphqlHTTP } from 'express-graphql'
import { schema } from "./schema.js"

const app = express();

app.use(express.json());
app.use(cors());

const createUser = (input) => {
    const id = Date.now
    return {
        id, ...input
    }
}

const users = [
    { id: 1, username: "Mbpappa", age: 30, posts: [{ id: 1, title: "first post" }] }
]

const root = {
    getAllUsers: () => {
        return users
    },
    getUser: ({ id }) => {
        return users.find(user => user.id == id)
    },
    createUser: ({ input }) => {
        const user = createUser(input)
        users.push(user)
        return user
    }
}

app.use('/graphql', graphqlHTTP({
    graphiql: true,
    schema,
    rootValue: root
}))

app.listen(5000, () => {
    console.log(`Сервер запущен на http://localhost:${5000}`);
});
