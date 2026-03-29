import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLNonNull,
  GraphQLList,
} from "graphql";
import { UserType } from "../types/UserType";
import { PostType } from "../types/PostType";
import { AppContext } from "../context";

export const QueryType = new GraphQLObjectType<unknown, AppContext>({
  name: "Query",
  fields: () => ({
    users: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
      resolve: (_source, _args, ctx) => ctx.getUsers.execute(),
    },
    posts: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
      resolve: (_source, _args, ctx) => ctx.getPosts.execute(),
    },
    user: {
      type: UserType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: (_source, { id }: { id: string }, ctx) =>
        ctx.getUserById.execute(Number(id)),
    },
  }),
});
