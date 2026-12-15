import { GraphQLObjectType, GraphQLSchema } from "graphql";
import AuthFields from "../auth/graphql/auth.fields.js";

export const graphql_schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: "query",
    fields: {
      ...AuthFields.Query(),
    },
  }),
  mutation: new GraphQLObjectType({
    name: "mutation",
    fields: {
      ...AuthFields.mutation(),
    },
  }),
});
