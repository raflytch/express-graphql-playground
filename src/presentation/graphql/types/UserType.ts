import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLNonNull,
  GraphQLList,
} from "graphql";
import { User } from "../../../domain/entities/user";
import { AppContext } from "../context";
import { PostType } from "./PostType";

export const UserType = new GraphQLObjectType<User, AppContext>({
  name: "User",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: GraphQLInt },
    created_at: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (user) => user.created_at.toISOString(),
    },
    posts: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
      resolve: (user, _args, ctx) => ctx.getPostsByUserId.execute(user.id),
    },
  }),
});
