# Nazareno Comvision

A redesigned CSST106 computer-vision lab notebook based on the public [kazamijimin/comvision](https://github.com/kazamijimin/comvision) repository.

The seven supplied PDF and editable DOCX briefs are included under `public/labs/` and linked from their activity pages:

1. Image Manipulation
2. Sobel and Canny Edge Detection
3. Histogram Equalization and Contrast Adjustment
4. SURF Feature Detection and Matching
5. PCA Facial Recognition / Eigenfaces
6. YOLOv11 Object Detection
7. Image Segmentation

Original source notes retain title, numbering, and compatibility discrepancies found in the supplied documents. Three additional activities are labeled as extensions and have no supplied source brief:

8. Color Spaces and Channel Analysis
9. Spatial Filtering and Image Kernels
10. Thresholding and Morphological Cleanup

## Run locally

```bash
npm install
npm run dev
```

Build the static site with `npm run build`. It uses Vite and does not require a backend.
