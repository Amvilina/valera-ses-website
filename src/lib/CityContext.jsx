import { createContext, useContext, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  persistCity,
  personalizeLanding,
  readCityFromSearch,
  resolveCity,
  withCityQuery,
} from "./city-personalize";

const CityContext = createContext({
  city: null,
  citySlug: "",
  withCity: (path) => path,
  personalize: (page) => page,
});

export function CityProvider({ children }) {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const city = useMemo(() => {
    const fromUrl = resolveCity(searchParams.get("city") || searchParams.get("город"));
    if (fromUrl) {
      persistCity(fromUrl);
      return fromUrl;
    }
    return readCityFromSearch(location.search);
  }, [searchParams, location.search]);

  const value = useMemo(
    () => ({
      city,
      citySlug: city?.slug ?? "",
      withCity: (path) => withCityQuery(path, city?.slug),
      personalize: (page) => personalizeLanding(page, city),
    }),
    [city],
  );

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity() {
  return useContext(CityContext);
}