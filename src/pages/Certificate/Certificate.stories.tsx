import type { Meta, StoryObj } from "@storybook/react-vite";
import { delay, HttpResponse } from "msw";
import { graphql } from "msw/graphql";

import { GRAPHQL_URL } from "../../api/infra/gitHub/gitHubClient";
import Certificate from "./Certificate";

const gitHub = graphql.link(GRAPHQL_URL);

const meta: Meta<typeof Certificate> = {
  component: Certificate,
  parameters: {
    query: {
      member: "sunjae95",
    },
    msw: {
      handlers: [
        gitHub.query("GetTeams", () =>
          HttpResponse.json({ data: { teams: [{ name: "leetcode02" }] } }),
        ),
        gitHub.query("GetTeamMembers", () =>
          HttpResponse.json({
            data: {
              members: [
                {
                  login: "Sunjae95",
                  avatarUrl:
                    "https://avatars.githubusercontent.com/u/63578094?v=4",
                },
              ],
            },
          }),
        ),
      ],
    },
  },
};

export default meta;

export const Default: StoryObj<typeof Certificate> = {};

export const Loading: StoryObj<typeof meta> = {
  parameters: {
    msw: {
      handlers: [gitHub.query("GetTeams", async () => await delay("infinite"))],
    },
  },
};

export const NotFound: StoryObj<typeof meta> = {
  parameters: {
    msw: {
      handlers: [
        gitHub.query("GetTeams", () =>
          HttpResponse.json({ data: { teams: [{ name: "leetcode02" }] } }),
        ),
        gitHub.query("GetTeamMembers", () =>
          HttpResponse.json({
            data: {
              members: [],
            },
          }),
        ),
      ],
    },
  },
};

export const ServerError: StoryObj<typeof meta> = {
  parameters: {
    msw: {
      handlers: [
        gitHub.query("GetTeams", () =>
          HttpResponse.json({
            errors: [
              {
                message: `Cannot fetch teams"`,
              },
            ],
          }),
        ),
        gitHub.query("GetTeamMembers", () =>
          HttpResponse.json({
            errors: [
              {
                message: `Cannot fetch team members"`,
              },
            ],
          }),
        ),
      ],
    },
  },
};
