import TreeMenu from "../tree-view/menu";
import Tabs from "../tabs/tabs";
import TicTacToe from "../tic-tac-toe/indxex";
import LightDarkMode from "../light-dark-mode";
import RendomColorGenerator from "../rendom-color";
import { useContext } from "react";
import { FeatureFlageContext } from "./context";
import Accordian from "../accordian";

const FeatureFlage = () => {
  const { loading, enabledFLag } = useContext(FeatureFlageContext);
  const componentsToRender = [
    {
      key: "showLightAndDarkMode",
      component: <LightDarkMode />,
    },
    {
      key: "showTicTacToeBoard",
      component: <TicTacToe />,
    },
    {
      key: "showRandomColorGenerator",
      component: <RendomColorGenerator />,
    },
    {
      key: "showAccordian",
      component: <Accordian />,
    },
    {
      key: "showTreeView",
      component: <TreeMenu />,
    },
    {
      key: "showTabs",
      component: <Tabs />,
    },
  ];

  const checkComponents = (getComponents) => {
    return enabledFLag[getComponents];
  };

  if (loading) return <div className="">plaese wait data loading !!</div>;

  return (
    <div className="">
      Feature flag
      {componentsToRender.map((components) =>
        checkComponents(components.key) ? components.component : null
      )}
    </div>
  );
};

export default FeatureFlage;
