import { GraphQLSchema } from "graphql";
import { QueryType } from "./resolvers/queryResolver";
import { MutationType } from "./resolvers/mutationResolver";

export const schema = new GraphQLSchema({
  query: QueryType,
  mutation: MutationType,
});
