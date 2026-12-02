import axios from "axios";

/**
 * This method returns a auth client.
 * @returns {AxiosInstance} The non-auth instance for getMemberInfo and authenticateMember API calls.
 */
export const getRCRestClient = () =>
  axios.create({
    baseURL: "https://platform.ringcentral.com",
    timeout: 10000,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json ",
      Authorization:
        "Basic Y2E4MTMxZGFCNjZGN2MxODZmZDE2MmJlMEExMjgzMUM3OWM3NjM3NDU5ODM5MmI1OTI1MjMzOGJjY2M5OGZjZjoxMjY4NDZCRmExOGFjNTMyY2E0ZDBkZmM0MjUwZWUzODE2ZmU4Njc1NjEwNzJGNUJDMDYwMTEzNmZiYzk2MDI4",
    },
  });

export const getBJRestClient = () =>
  axios.create({
    baseURL: "https://api.bluejeans.com",
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
