import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLNonNull,
} from "graphql";
import { Post } from "../../../domain/entities/post";
import { AppContext } from "../context";

export const PostType = new GraphQLObjectType<Post, AppContext>({
  name: "Post",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    content: { type: GraphQLString },
    user_id: { type: new GraphQLNonNull(GraphQLInt) },
    created_at: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (post) => post.created_at.toISOString(),
    },
  }),
});
