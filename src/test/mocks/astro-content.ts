export const getCollection = async (collectionName: string) => {
  if (collectionName === "staticData") {
    return [
      { id: "es", data: { profileName: "Hola" } },
      { id: "en", data: { profileName: "Hello" } },
    ];
  }
  return [];
};

export const defineCollection = (config: any) => config;
export const z = {};
