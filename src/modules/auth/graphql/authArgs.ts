import { GraphQLInt, GraphQLNonNull, GraphQLString } from "graphql";
import { UserGender } from "./authEnum.js";

export const createUserArgs = {
  _id: { type: new GraphQLNonNull(GraphQLString) },
  name: { type: new GraphQLNonNull(GraphQLString) },
  age: { type: new GraphQLNonNull(GraphQLInt) },
  gender: {
    type: new GraphQLNonNull(UserGender),
  },
};
export const getUserArgs = {
  id: { type: new GraphQLNonNull(GraphQLInt) },
};
