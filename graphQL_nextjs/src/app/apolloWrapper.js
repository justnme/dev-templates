"use client";
import { ApolloProvider } from "@apollo/client/react";
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
    link: new HttpLink({
        uri: "http://localhost:5000/graphql",
    }),
    cache: new InMemoryCache(),
});

export default function ApolloWrapper({ children }) {
    return <ApolloProvider client={client}>{children}</ApolloProvider>;
}