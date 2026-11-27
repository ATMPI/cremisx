import React from "react";
import { Autocomplete, Grid, TextField } from "@mui/material";
import {
  getCountries,
  getRegions,
  getProvinces,
  getCities,
  getBrgys,
  getStates,
  getWorldCities,
} from "../../data/utilities";

export default function AddressSelect({ onFieldChange }) {
  const [countries, setCountries] = React.useState([]);
  const [regions, setRegions] = React.useState([]);
  const [provinces, setProvinces] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [brgys, setBrgys] = React.useState([]);
  const [countryCode, setCountryCode] = React.useState(null);
  const [states, setStates] = React.useState(null);
  const [worldCities, setWorldCities] = React.useState(null);
  const addressArray = {
    philippines: [
      {
        name: "region",
        label: "Region",
        options: regions,
        optionLabel: (option) => option.regDesc || "",
      },
      {
        name: "province",
        label: "Province",
        options: provinces,
        optionLabel: (option) => option.provDesc || "",
      },
      {
        name: "city",
        label: "City",
        options: cities,
        optionLabel: (option) => option.citymunDesc || "",
      },
      {
        name: "brgy",
        label: "Barangay",
        options: brgys,
        optionLabel: (option) => option.brgyDesc || "",
      },
    ],

    other: [
      {
        name: "state",
        label: "State",
        options: states,
        optionLabel: (option) => option.name || "",
      },
      {
        name: "cityWorld",
        label: "City",
        options: worldCities,
        optionLabel: (option) => option.name || "",
      },
    ],
  };

  // Philippines country ID = 164

  const loadCountries = React.useCallback(async () => {
    try {
      const data = await getCountries();
      setCountries(data);
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
  }, []);

  const loadRegions = React.useCallback(async (countryId = null) => {
    try {
      const data = await getRegions(countryId);
      setRegions(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const loadProvinces = React.useCallback(async (regionID = null) => {
    try {
      const data = await getProvinces(regionID);
      setProvinces(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const loadCities = React.useCallback(async (provinceID = null) => {
    try {
      const data = await getCities(provinceID);
      setCities(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const loadBrgys = React.useCallback(async (cityID = null) => {
    try {
      const data = await getBrgys(cityID);
      setBrgys(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const loadStates = React.useCallback(async (countryID = null) => {
    try {
      const data = await getStates(countryID);
      setStates(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const loadWorldCities = React.useCallback(async (statesID = null) => {
    try {
      const data = await getWorldCities(statesID);
      setWorldCities(data);
    } catch (error) {
      console.error("Error fetching regions:", error);
    }
  }, []);

  const handleAutoCompleteFieldChange = React.useCallback(
    (name) => (e, newValue) => {
      let id = newValue?.id ?? "";
      switch (name) {
        case "country":
          setCountryCode(id);

          if (newValue) {
            if (newValue.id == "164") {
              id = newValue.id;
              loadRegions(id);
            } else {
              loadStates(id);
              setWorldCities();
            }
          } else {
            setRegions([]);
            setProvinces([]);
            setCities([]);
          }
          break;
        case "region":
          if (newValue) {
            id = newValue.regCode;
            loadProvinces(id);
          } else {
            setProvinces([]);
            setCities([]);
          }
          break;

        case "province":
          if (newValue) {
            id = newValue.provCode;
            loadCities(id);
          } else {
            setCities([]);
            setBrgys([]);
          }
          break;
        case "city":
          if (newValue) {
            id = newValue.citymunCode;
            loadBrgys(id);
          } else {
            setBrgys([]);
          }
          break;
        case "state":
          if (newValue) {
            id = newValue.id;
            loadWorldCities(id);
          } else {
            setWorldCities([]);
          }
          break;
        default:
          loadRegions();
          break;
      }
      onFieldChange(name, id);
    },
    [
      onFieldChange,
      loadRegions,
      loadProvinces,
      loadCities,
      loadBrgys,
      loadStates,
      loadWorldCities,
    ]
  );

  React.useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  console.log("countryCode", countryCode);
  // Philippines country ID = 164
  const selectedFields =
    countryCode === 164 ? addressArray.philippines : addressArray.other;

  console.log("selectedFields", selectedFields);

  return (
    <>
      <Grid key={"country"} size={{ xs: 12, sm: 6 }} sx={{ display: "flex" }}>
        <Autocomplete
          disablePortal
          name="country"
          getOptionLabel={(country) => country.name}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          options={countries}
          sx={{ width: "100%" }}
          onChange={handleAutoCompleteFieldChange("country")}
          renderInput={(params) => <TextField {...params} label="Country" />}
        />
      </Grid>

      {countryCode &&
        selectedFields.map((field) => (
          <Grid
            key={field.name}
            size={{ xs: 12, sm: 6 }}
            sx={{ display: "flex" }}
          >
            <Autocomplete
              disablePortal
              name={field.name}
              options={field.options || []}
              getOptionLabel={field.optionLabel}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              sx={{ width: "100%" }}
              onChange={handleAutoCompleteFieldChange(field.name)}
              renderInput={(params) => (
                <TextField {...params} label={field.label} />
              )}
            />
          </Grid>
        ))}
    </>
  );
}
