import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";
import Accordian from "./components/accordian";
import RendomColorGenerator from "./components/rendom-color";
import StarRating from "./components/star-rating";
import ScrollIndicator from "./components/image-slider";
import MakeMoreData from "./components/load-more-data";
import TreeMenu from "./components/tree-view/menu";
import menus from "./components/tree-view/data";
import GenerateQrCode from "./components/qr-code-reader";
import LightDarkMode from "./components/light-dark-mode";
import ScrollingIndicatorProgress from "./components/scrolling-indicator";
import Tabs from "./components/tabs/tabs";
import GithubProfileFinder from "./components/github-user-profile";
import SearchData from "./components/search-autocomplet";
import TicTacToe from "./components/tic-tac-toe/indxex";
import FeatureFlageGlobalState from "./components/feature-flag/context";
import FeatureFlage from "./components/feature-flag";
import UseFetchHookTest from "./components/use-feach/test";
import UseOutSideClick from "./components/use-outside-click/test";
import UseWindowResizeTest from "./components/use-window-resize/test";
import ScrolBottomAndUp from "./components/scrol-top-botton";
function App() {
  return (
    <>
      {/* <Accordian/> */}
      {/* <RendomColorGenerator/> */}

      {/* <StarRating numberOfStar={5}/> */}

      {/* <ScrollIndicator url={"https://picsum.photos/v2/list"} page={1} limit={10} /> */}

      {/* <MakeMoreData/> */}

      {/* <TreeMenu menus={menus} /> */}

      {/* <GenerateQrCode/> */}

      {/* <LightDarkMode/> */}

      {/* <ScrollingIndicatorProgress url={'https://dummyjson.com/products?limit=100'}/> */}

      {/* <Tabs/> */}

      {/* <GithubProfileFinder/> */ } 

      {/* <SearchData/> */}

      {/* <TicTacToe/> */}
{/* 
      <FeatureFlageGlobalState>
        <FeatureFlage/>
      </FeatureFlageGlobalState> */}

      {/* <UseFetchHookTest/> */}


      {/* <UseOutSideClick/> */}

      {/* <UseWindowResizeTest/> */}

      <ScrolBottomAndUp/>
      </>
  );
}

export default App;
