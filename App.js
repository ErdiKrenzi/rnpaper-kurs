import React from "react";
import { PaperProvider , MD3LightTheme} from "react-native-paper";
import PaperExamples from "./components/paper";


const theme ={
  ...
  MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary:"blue",
  },
};

export default function App (){
  return (
    <PaperProvider theme={theme}> 
      {/* Ketu thrrasim komponetnet ton kryesor*/}
      <PaperExamples/>
    </PaperProvider>
  );
}