import api from "../src/api";

export async function getCountries() {
  let response;
  try {
    response = await api.get("/utilities/countries/list");
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
export async function getRegions(countryId = null) {
  const url = countryId
    ? `/utilities/regions/list/${countryId}`
    : `/utilities/regions/list`;

  console.log("Requesting URL:", url);

  try {
    const response = await api.get(url);

    console.log("Response:", response.data);

    return response.data;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error;
  }
}
export async function getProvinces(regionID = null) {
  const url = regionID
    ? `/utilities/provinces/list/${regionID}`
    : `/utilities/provinces/list`;
  let response;
  try {
    response = await api.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
export async function getCities(provinceID = null) {
  const url = provinceID
    ? `/utilities/cities/list/${provinceID}`
    : `/utilities/cities/list`;
  let response;
  try {
    response = await api.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
export async function getBrgys(cityID = null) {
  const url = cityID
    ? `/utilities/brgys/list/${cityID}`
    : `/utilities/brgys/list`;
  let response;
  try {
    response = await api.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
export async function getStates(countryID = null) {
  const url = countryID
    ? `/utilities/states/list/${countryID}`
    : `/utilities/states/list`;
  let response;
  try {
    response = await api.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
export async function getWorldCities(statesID = null) {
  const url = statesID
    ? `/utilities/worldCities/list/${statesID}`
    : `/utilities/worldCities/list`;
  let response;
  try {
    response = await api.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
