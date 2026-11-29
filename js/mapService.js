import { loadEsriModules } from "./esriLibrary.js";
import * as templates from "./templates.js";

export async function createMapView(containerId = "viewDiv") {
  const esri = await loadEsriModules();

  const map = new esri.Map({
    basemap: "satellite",
  });

  const view = new esri.MapView({
    container: containerId,
    map: map,
    center: [44.3, 24.8],
    zoom: 6,
  });

  templates.setupLayerListWidget(view);

  return view;
}
