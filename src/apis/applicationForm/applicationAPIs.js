import httpClient from "../../utils/httpClient";

export const getMasterOptions = (qId) => {
  return httpClient
    .get(`/asa/control-by-question-id/${qId}`)
    .then((response) => response.data);
};
//  export const getAllApplicants = (qId = null) => {
//   const url = qId
//     ? `/get-all-applicants/${qId}`
//     : `/get-all-applicants`;

//   return httpClient
//     .get(url)
//     .then(response => response.data);
// };
export const getAllApplicants = async (qId = null) => {
  const url = qId ? `/asa/get-application-details/${qId}` : `/asa/get-all-applicants`;
  const response = await httpClient.get(url);
  return response.data;
};
export const getApplicantsbyid = async (qId = null) => {
  const url = `/asa/get-application-details/${qId}`;
  const response = await httpClient.get(url);
  //  const response = await httpClient.get(`/asa/get-application-details/${qId}`);
  return response.data;
};
export const getAllStates = async () => {
  const response = await httpClient.get("/asa/states/get-all-states");
  return response.data;
};

export const getAllDistricts = async () => {
  const response = await httpClient.get("/asa/district/get-all-districts");
  return response.data;
};


export const SubmitApplication = (params) => {
  return httpClient
    .post("/asa/create-application", params)
    .then(response => response.data);
};

//MAINAK PAUL
export const updateApplication = (id, params) => {
  return httpClient
    .put(`/asa/update-application/${id}`, params)
    .then(response => response.data);
};
