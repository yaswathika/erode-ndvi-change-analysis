# Vegetation Change Analysis of Erode District (2020–2025)

A remote sensing project comparing vegetation health and spatial change in **Erode District, Tamil Nadu** between **2020 and 2025** using the Normalized Difference Vegetation Index (**NDVI**) derived from Sentinel-2 imagery in **Google Earth Engine (GEE)** and styled in **QGIS**.

## Key Findings
| Metric | Value |
| :--- | :--- |
| **Mean NDVI (2020)** | `0.4177` |
| **Mean NDVI (2025)** | `0.4955` |
| **Mean NDVI Change (2025 − 2020)** | **+0.0777** (+18.6%) |

* **Observation:** Overall mean vegetation greenness across Erode District increased by **+0.0777** from 2020 to 2025. The difference map highlights widespread stable-to-positive vegetation change (light green) across the district, with localized patches of decline (orange) near the northeastern border.

## Maps
*(Upload your three screenshots to a `maps/` folder in your repository with these filenames)*

| 2020 NDVI Map | 2025 NDVI Map |
| :---: | :---: |
| ![2020 NDVI Map](maps/erode_ndvi_2020.jpg) | ![2025 NDVI Map](maps/erode_ndvi_2025.jpg) |

### Vegetation Change (Difference Map: 2025 − 2020)
![NDVI Difference Map](maps/erode_ndvi_difference.jpg)

## Project Details & Methodology
* **Study Area:** Erode District, Tamil Nadu, India (`FAO/GAUL/2015/level2`)
* **Satellite Dataset:** Sentinel-2 Surface Reflectance (`COPERNICUS/S2_SR_HARMONIZED`)
* **Cloud Filtering:** `< 20%` cloudy pixel percentage
* **NDVI Formula:** `NDVI = (B8 - B4) / (B8 + B4)` (NIR = `B8`, Red = `B4`)
* **Export:** Exported as `Erode_NDVI_Diff_2025_minus_2020` to Google Drive at **10 m** spatial resolution
* **Tools Used:** Google Earth Engine (JavaScript API), Google Drive, QGIS

## Repository Structure
```text
├── README.md
├── ndvi_change_erode.js          # Google Earth Engine script
└── maps/
    ├── erode_ndvi_2020.jpg       # 2020 NDVI map screenshot
    ├── erode_ndvi_2025.jpg       # 2025 NDVI map screenshot
    └── erode_ndvi_difference.jpg # 2025 − 2020 difference map screenshot
