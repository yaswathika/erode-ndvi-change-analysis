// =========================================================================
// Vegetation Change Analysis of Erode District (2020 - 2025)
// Dataset: Sentinel-2 Surface Reflectance (COPERNICUS/S2_SR_HARMONIZED)
// Author: [Your Name]
// =========================================================================

// 1. Define Area of Interest: Erode District, Tamil Nadu
var erode = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM1_NAME', 'Tamil Nadu'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Erode'));

Map.centerObject(erode, 10);

// 2. Load Sentinel-2 Surface Reflectance data for 2020 and 2025
var s2_2020 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(erode)
  .filterDate('2020-01-01', '2020-12-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

var s2_2025 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(erode)
  .filterDate('2025-01-01', '2025-12-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

// 3. Function to calculate NDVI (NIR = B8, Red = B4)
function addNDVI(image) {
  var ndvi = image.normalizedDifference(['B8', 'B4']).rename('NDVI');
  return image.addBands(ndvi);
}

// 4. Create median NDVI composites clipped to Erode District
var ndvi2020 = s2_2020.map(addNDVI)
  .select('NDVI')
  .median()
  .clip(erode)
  .rename('NDVI_2020');

var ndvi2025 = s2_2025.map(addNDVI)
  .select('NDVI')
  .median()
  .clip(erode)
  .rename('NDVI_2025');

// 5. Calculate NDVI Difference (2025 - 2020)
var ndviDiff = ndvi2025.subtract(ndvi2020)
  .rename('NDVI_Diff_2025_minus_2020');

// 6. Visualization Parameters & Map Layers
var ndviVis = {
  min: 0,
  max: 0.8,
  palette: ['red', 'yellow', 'green', 'darkgreen']
};

var diffVis = {
  min: -0.3,
  max: 0.3,
  palette: ['d73027', 'fdae61', 'ffffbf', 'a6d96a', '1a9850']
};

Map.addLayer(ndvi2020, ndviVis, 'Erode NDVI (2020)');
Map.addLayer(ndvi2025, ndviVis, 'Erode NDVI (2025)');
Map.addLayer(ndviDiff, diffVis, 'NDVI Change (2025 - 2020)');
Map.addLayer(
  erode.style({color: 'black', fillColor: '00000000', width: 2}),
  {},
  'Erode Boundary'
);

// 7. Helper function to compute Mean NDVI for Erode District
function getMeanNDVI(image, bandName) {
  var stats = image.reduceRegion({
    reducer: ee.Reducer.mean(),
    geometry: erode.geometry(),
    scale: 100,
    maxPixels: 1e9
  });
  return stats.get(bandName);
}

print('Mean NDVI (2020):', getMeanNDVI(ndvi2020, 'NDVI_2020'));
print('Mean NDVI (2025):', getMeanNDVI(ndvi2025, 'NDVI_2025'));
print('Mean NDVI Change (2025 - 2020):', getMeanNDVI(ndviDiff, 'NDVI_Diff_2025_minus_2020'));

// 8. Export the difference map to Google Drive (appears in the Tasks tab)
Export.image.toDrive({
  image: ndviDiff,
  description: 'Erode_NDVI_Diff_2025_minus_2020',
  folder: 'EarthEngine_Exports',
  region: erode.geometry(),
  scale: 10,
  maxPixels: 1e10
});
