import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLInt,
  GraphQLNonNull,
} from "graphql";
import { UserType } from "../types/UserType";
import { PostType } from "../types/PostType";
import { AppContext } from "../context";

export const MutationType = new GraphQLObjectType<unknown, AppContext>({
  name: "Mutation",
  fields: () => ({
    createUser: {
      type: new GraphQLNonNull(UserType),
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        age: { type: GraphQLInt },
      },
      resolve: (
        _source,
        args: { name: string; email: string; age?: number },
        ctx,
      ) => ctx.createUser.execute(args),
    },
    createPost: {
      type: new GraphQLNonNull(PostType),
      args: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        content: { type: GraphQLString },
        user_id: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (
        _source,
        args: { title: string; content?: string; user_id: number },
        ctx,
      ) => ctx.createPost.execute(args),
    },
  }),
});
