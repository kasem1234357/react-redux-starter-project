// @ts-nocheck
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { subscribe } from "diagnostics_channel";
import { get } from "http";
import { Edit } from "lucide-react";
import { log } from "util";
import { academyEndPoints } from "./sections/demo";
import { chatAndNotificationEndPoints } from "./sections/ChatAndNotification";
import { OrganizationResponse } from "../../../types/response/organization";
import { CountriesResponse } from "../../../types/response/countries";
import { baseURL } from "~/config/ApiConfig";


export const Api = createApi({
  reducerPath: "Api",
  refetchOnMountOrArgChange: true,

  baseQuery: fetchBaseQuery({
    baseUrl: baseURL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("TZ", Intl.DateTimeFormat().resolvedOptions().timeZone);
        headers.set("access_token", token);
      }
      headers.set("lang", localStorage.getItem("lang") || "en");
      return headers;
    },

    credentials: "include",
  }),

  //
  tagTypes: [
    "Courts",
    "homeView",
    "pricing",
    "organization",
    "clubs",
    "Club",
    "Coach",
    "booking-all",
    "services",
    "players",
    "memberships",
    "paymentMethods",
    "profile",
    "booking",
    "category",
    "prizes",
    "leagues",
    "sponsors",
    "tournaments",
    "league-groups",
    "tournament-groups",
    "events",
    "event-groups",
    "academy",
    "chats",
    "notifications",
    "report",
    "single-booking",
  ],
  endpoints: (builder) => ({
  })
});

export const {} = Api;
