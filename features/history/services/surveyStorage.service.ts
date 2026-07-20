import { documentDirectory, getInfoAsync, makeDirectoryAsync, copyAsync, deleteAsync } from 'expo-file-system/build/legacy/FileSystem';

const BASE_SURVEY_DIR = `${documentDirectory}surveys/`;

export const initStorage = async () => {
  if (!documentDirectory) return;
  const dirInfo = await getInfoAsync(BASE_SURVEY_DIR);
  if (!dirInfo.exists) {
    await makeDirectoryAsync(BASE_SURVEY_DIR, { intermediates: true });
  }
};

export const saveSurveyImage = async (surveyId: string, imageUri: string, filename: string): Promise<string> => {
  await initStorage();
  if (!documentDirectory) return imageUri;
  
  const surveyDir = `${BASE_SURVEY_DIR}${surveyId}/`;
  const dirInfo = await getInfoAsync(surveyDir);
  if (!dirInfo.exists) {
    await makeDirectoryAsync(surveyDir, { intermediates: true });
  }

  const destinationUri = `${surveyDir}${filename}`;
  await copyAsync({ from: imageUri, to: destinationUri });
  
  return destinationUri;
};

export const deleteSurveyImages = async (surveyId: string) => {
  if (!documentDirectory) return;
  const surveyDir = `${BASE_SURVEY_DIR}${surveyId}/`;
  const dirInfo = await getInfoAsync(surveyDir);
  if (dirInfo.exists) {
    await deleteAsync(surveyDir, { idempotent: true });
  }
};
