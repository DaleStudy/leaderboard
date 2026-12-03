import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
  gql,
  type TypedDocumentNode,
} from "@apollo/client";

export const GRAPHQL_URL = "https://graphql.daleseo.workers.dev/";

const client = new ApolloClient({
  link: new HttpLink({ uri: GRAPHQL_URL }),
  cache: new InMemoryCache(),
});

export { client };

export interface GitHubTeam {
  name: string;
}

export async function getTeams() {
  const query: TypedDocumentNode<{ teams: GitHubTeam[] }> = gql`
    query GetTeams {
      teams {
        name
      }
    }
  `;
  const { data } = await client.query({
    query,
    errorPolicy: "none",
  });
  return data.teams;
}

export interface GitHubMember {
  login: string;
  avatarUrl: string;
}

export async function getTeamMembers(teamName: string) {
  const query: TypedDocumentNode<
    { members: GitHubMember[] },
    { teamName: string }
  > = gql`
    query GetTeamMembers($teamName: String!) {
      members(teamName: $teamName) {
        login
        avatarUrl
      }
    }
  `;
  const { data } = await client.query({
    query,
    errorPolicy: "none",
    variables: { teamName },
  });
  return data.members;
}

export type GitHubTree = {
  path: string;
  type: string;
};

export async function getGitTrees() {
  const query: TypedDocumentNode<{ gitTrees: GitHubTree[] }> = gql`
    query GetGitTrees {
      gitTrees {
        path
        type
      }
    }
  `;
  const { data } = await client.query({
    query,
    errorPolicy: "none",
  });
  return data.gitTrees;
}
