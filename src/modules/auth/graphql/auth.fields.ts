import { GraphQLList } from "graphql";
import { UserType } from "./authEnum";
import { createUserArgs, getUserArgs } from "./authArgs.js";
import authService from "../auth.service.js";

let users = [
  { id: 1, name: "ahmed", age: 20, gender: "male" },
  { id: 2, name: "mohamed", age: 30, gender: "male" },
  { id: 3, name: "salma", age: 28, gender: "female" },
];

class AuthFields {
  constructor() {}

  Query = () => {
    return {
      getUser: {
        type: UserType,
        description: "this is api to get one user",
        // args: getUserArgs,
        resolve: (parent: any, args: any,context:any) => {
            
        //   return authService.getUser(args, users);
        return context.req.raw.user
        },
      },

      getUsers: {
        type: new GraphQLList(UserType),
        description: "this is api to get all users",

        resolve: (parent: any, args: any) => {
            return authService.getUsers()
        },
      },
    };
  };
  mutation = () => {
    return {
      createUser: {
        type: new GraphQLList(UserType),
        args: createUserArgs,
        resolve: (parent: any, args: any) => {
          return authService.createUser(args);
        },
      },
    };
  };
}
export default new AuthFields();
