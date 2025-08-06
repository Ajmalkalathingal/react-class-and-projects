import { createContext, useEffect, useState } from "react";
import featureFlagsDataServiceCall from "../data";

export const FeatureFlageContext = createContext(null);



export default function FeatureFlageGlobalState({ children }) {
  const [loading, setLoading] = useState(false);
  const [enabledFLag, setEnabledFlage] = useState({});

  async function feachFeatureFlage() {
    try {
      setLoading(true);
      const response = await featureFlagsDataServiceCall();
      console.log(response);
      setEnabledFlage(response);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      throw new Error(error);
    }
  }

  useEffect(() => {
    feachFeatureFlage();
  }, []);
  return (
    <FeatureFlageContext.Provider value={{ loading, enabledFLag }}>
      {children}
    </FeatureFlageContext.Provider>
  );
}
