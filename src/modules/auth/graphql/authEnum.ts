import { GraphQLEnumType, GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";


  export const UserType = new GraphQLObjectType({
    name: "getUsers",
    fields: {
      _id: { type: GraphQLString },
      fName: { type: GraphQLString },
      lName: { type: GraphQLString },
      age: { type: GraphQLInt },
      gender: { type: GraphQLString },
    },
  });
    export const UserGender = new GraphQLEnumType({
    name: "UserGender",
    values: {
      male: { value: "male" },
      feMale: { value: "feMale" },
    },
  });


