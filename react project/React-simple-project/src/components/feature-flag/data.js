const dummyApiResponse = {
  showLightAndDarkMode: false,
  showTicTacToeBoard: true,
  showRandomColorGenerator: true,
  showAccordian: true,
  showTreeView: true,
  showTabs: true,
};

function featureFlagsDataServiceCall() {
  return new Promise((resove, reject) => {
    if (dummyApiResponse) {
      setTimeout(resove(dummyApiResponse), 500);
    } else {
      reject("some error occured");
    }
  });
}

export default featureFlagsDataServiceCall;
