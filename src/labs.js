export const course = {
  code: 'CSST106',
  title: 'Perception and Computer Vision',
  section: 'BSCS-4A',
  student: 'Nick Narry S. Mendoza',
  term: '1st Semester',
  academicYear: '2026-2027',
  instructor: 'Jeremy Reyes',
};

export const members = [
  { name: 'Nick Narry S. Mendoza', role: 'Student author', initials: 'NM', accent: 'lime' },
];

export const labs = [
  {
    id: '1',
    number: '01',
    title: 'Image Manipulation',
    theme: 'Foundations',
    weeks: 'Weeks 1-2',
    accent: 'lime',
    description: 'Explore how digital images are represented, inspected, and transformed with OpenCV.',
    sourceFile: 'lab 1.docx',
    sourcePath: './labs/lab-1.docx',
    sourcePdfPath: './labs/lab-1.pdf',
    objective: 'Familiarize yourself with computer vision concepts, digital image representation, and basic image operations using OpenCV.',
    background: 'An image can be represented as a two-dimensional or three-dimensional array of pixel values. This activity introduces grayscale and color images, channels, resolution, BGR ordering, and the relationship between pixels and visual output.',
    materials: ['Computer with Python and OpenCV installed', 'Sample color and grayscale images'],
    prerequisites: ['Basic Python syntax', 'Basic understanding of arrays and image files'],
    steps: [
      'Load a color image with cv2.imread and display its shape.',
      'Identify the height, width, channels, and BGR color ordering.',
      'Convert the image to grayscale and compare it with the original.',
      'Inspect pixel values at selected coordinates and change a pixel value.',
      'Crop a region of interest, resize the image, and rotate it by 90 degrees.',
    ],
    code: `import cv2

image = cv2.imread('input.jpg')
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
cropped = image[40:240, 60:260]
resized = cv2.resize(image, (320, 240))
rotated = cv2.rotate(image, cv2.ROTATE_90_CLOCKWISE)

print('height, width, channels:', image.shape)
cv2.imshow('Original', image)
cv2.imshow('Grayscale', gray)
cv2.waitKey(0)
cv2.destroyAllWindows()`,
    questions: ['How are images represented digitally?', 'What is the significance of color channels and pixel values?', 'What real-life applications use basic image manipulation?'],
    deliverables: ['Short report describing the operations performed', 'Screenshots of the original, grayscale, and manipulated images'],
    references: [],
    sourceNote: 'The supplied document labels this as Laboratory Exercise No. 1 and uses the topic Image Manipulation.',
  },
  {
    id: '2',
    number: '02',
    title: 'Edge Detection',
    theme: 'Methods',
    weeks: 'Weeks 3-4',
    accent: 'blue',
    description: 'Compare Sobel and Canny edge maps and explain how each method extracts image boundaries.',
    sourceFile: 'lab 2.docx',
    sourcePath: './labs/lab-2.docx',
    sourcePdfPath: './labs/lab-2.pdf',
    objective: 'Implement Sobel and Canny edge detection with Python and OpenCV, then compare the resulting edge maps.',
    background: 'Edge detection identifies strong changes in image intensity. Sobel estimates gradients in horizontal and vertical directions, while Canny uses smoothing, gradient computation, non-maximum suppression, and thresholding to produce a cleaner edge map.',
    materials: ['Python', 'OpenCV', 'Matplotlib', 'input.jpg'],
    prerequisites: ['Grayscale image loading', 'Basic image filtering'],
    steps: ['Load the input image in grayscale.', 'Apply Gaussian blur to reduce noise.', 'Compute Sobel x and y gradients and combine their magnitudes.', 'Apply Canny with lower and upper thresholds of 100 and 200.', 'Display the original, Sobel, and Canny results side by side.'],
    code: `import cv2
import matplotlib.pyplot as plt

image = cv2.imread('input.jpg', cv2.IMREAD_GRAYSCALE)
blurred = cv2.GaussianBlur(image, (3, 3), 0)
sobel_x = cv2.Sobel(blurred, cv2.CV_64F, 1, 0, ksize=3)
sobel_y = cv2.Sobel(blurred, cv2.CV_64F, 0, 1, ksize=3)
sobel = cv2.magnitude(sobel_x, sobel_y)
canny = cv2.Canny(blurred, 100, 200)

plt.subplot(1, 3, 1); plt.imshow(image, cmap='gray'); plt.title('Original')
plt.subplot(1, 3, 2); plt.imshow(sobel, cmap='gray'); plt.title('Sobel')
plt.subplot(1, 3, 3); plt.imshow(canny, cmap='gray'); plt.title('Canny')
plt.show()`,
    questions: ['How do Sobel and Canny edge maps differ?', 'Why is Gaussian blur applied before edge detection?', 'Which method preserves boundaries more clearly for the chosen image, and why?'],
    deliverables: ['Python program for both methods', 'Side-by-side output comparison', 'Explanation of the observed differences'],
    references: [],
    sourceNote: 'The filename identifies Experiment 02, but the document body says Laboratory Exercise No. 3 and Laboratory Activity 3.',
  },
  {
    id: '3',
    number: '03',
    title: 'Histogram Equalization and Contrast Adjustment',
    theme: 'Analysis',
    weeks: 'Weeks 4-5',
    accent: 'coral',
    description: 'Improve image visibility with global equalization, contrast stretching, and CLAHE.',
    sourceFile: 'lab 3.docx',
    sourcePath: './labs/lab-3.docx',
    sourcePdfPath: './labs/lab-3.pdf',
    objective: 'Understand and implement histogram equalization and contrast adjustment techniques, then analyze their effect on image quality.',
    background: 'Histogram equalization redistributes pixel intensities across the available range to improve contrast. CLAHE performs adaptive equalization on local regions and limits contrast amplification to reduce artifacts.',
    materials: ['Python', 'OpenCV', 'NumPy', 'Matplotlib', 'Sample images with different contrast conditions'],
    prerequisites: ['Grayscale and color image handling', 'Basic histogram interpretation'],
    steps: ['Load a grayscale or color image.', 'Convert to grayscale when needed and calculate its histogram.', 'Apply cv2.equalizeHist to a grayscale image.', 'Apply contrast stretching and CLAHE.', 'Display image and histogram results before and after processing.', 'Record visibility improvements and any noise amplification.'],
    code: `import cv2
import matplotlib.pyplot as plt

image = cv2.imread('low_contrast.jpg', cv2.IMREAD_GRAYSCALE)
equalized = cv2.equalizeHist(image)
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
adaptive = clahe.apply(image)

plt.figure(figsize=(12, 4))
for position, result, title in [(1, image, 'Original'), (2, equalized, 'Equalized'), (3, adaptive, 'CLAHE')]:
    plt.subplot(1, 3, position)
    plt.imshow(result, cmap='gray')
    plt.title(title)
    plt.axis('off')
plt.show()`,
    questions: ['What is histogram equalization?', 'Why is histogram equalization useful?', 'How does CLAHE differ from standard equalization?', 'What real-world applications benefit from contrast adjustment?'],
    deliverables: ['Python implementation', 'Before-and-after images', 'Histograms for each result', 'Observation of detail, noise, and artifacts'],
    references: [],
    sourceNote: 'The document covers global equalization, contrast stretching, and adaptive equalization using CLAHE.',
  },
  {
    id: '4',
    number: '04',
    title: 'SURF Feature Detection',
    theme: 'Practice',
    weeks: 'Week 6',
    accent: 'violet',
    description: 'Detect keypoints and descriptors with SURF, then compare feature matching approaches.',
    sourceFile: 'lab 4.docx',
    sourcePath: './labs/lab-4.docx',
    sourcePdfPath: './labs/lab-4.pdf',
    objective: 'Implement SURF feature detection in OpenCV, visualize keypoints, and understand how descriptors support image matching.',
    background: 'SURF detects important image regions and produces descriptors for matching. It uses integral images and Haar wavelet responses to provide a robust local feature representation.',
    materials: ['Python 3', 'opencv-contrib-python', 'NumPy', 'Sample object or scene images'],
    prerequisites: ['Basic image processing', 'Basic Python programming', 'OpenCV contrib modules'],
    steps: ['Load a grayscale image.', 'Create a SURF detector with a Hessian threshold.', 'Detect keypoints and descriptors.', 'Draw keypoints with size and orientation information.', 'Implement matching between two images.', 'Compare SURF with ORB and SIFT and explore upright SURF.'],
    code: `import cv2

image = cv2.imread('sample_image.jpg', cv2.IMREAD_GRAYSCALE)
surf = cv2.xfeatures2d.SURF_create(hessianThreshold=400)
keypoints, descriptors = surf.detectAndCompute(image, None)
visualized = cv2.drawKeypoints(
    image, keypoints, None, (255, 0, 0),
    cv2.DRAW_MATCHES_FLAGS_DRAW_RICH_KEYPOINTS,
)
print('Keypoints detected:', len(keypoints))
cv2.imshow('SURF Keypoints', visualized)
cv2.waitKey(0)
cv2.destroyAllWindows()`,
    questions: ['What effect does changing the Hessian threshold have on keypoint count?', 'What are SURF descriptors used for?', 'How does SURF compare with SIFT and ORB in speed and feature quality?'],
    deliverables: ['Keypoint visualization', 'Feature matching between two images', 'Comparison with ORB and SIFT'],
    references: ['https://pysource.com/2018/03/21/feature-detection-sift-surf-obr-opencv-3-4-with-python-3-tutorial-25/'],
    sourceNote: 'The source notes that SURF and SIFT may require contrib modules and may have patent or licensing considerations.',
  },
  {
    id: '5',
    number: '05',
    title: 'PCA Facial Recognition',
    theme: 'Dimensionality reduction',
    weeks: 'Weeks 7-8',
    accent: 'lime',
    description: 'Use eigenfaces and an SVM classifier to recognize faces in a reduced feature space.',
    sourceFile: 'lab 5.docx',
    sourcePath: './labs/lab-5.docx',
    sourcePdfPath: './labs/lab-5.pdf',
    objective: 'Load and preprocess high-dimensional face images, extract principal components, measure information retention, and classify identities with an SVM.',
    background: 'PCA transforms correlated image variables into orthogonal principal components. When applied to faces, these components become eigenfaces that represent important variations in the dataset while reducing computational cost.',
    materials: ['NumPy', 'Matplotlib', 'scikit-learn', 'Labeled Faces in the Wild dataset'],
    prerequisites: ['Matrix and vector basics', 'Python data handling', 'Introductory machine learning'],
    steps: ['Fetch LFW faces with at least 70 images per person.', 'Split the dataset into 80% training and 20% testing data.', 'Fit PCA with 150 components, randomized solver, and whitening.', 'Transform training and testing data.', 'Visualize the first 12 eigenfaces.', 'Train an RBF SVM and generate a classification report.', 'Plot cumulative explained variance and analyze failed predictions.'],
    code: `from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.datasets import fetch_lfw_people
from sklearn.model_selection import train_test_split

faces = fetch_lfw_people(min_faces_per_person=70, resize=0.4)
X_train, X_test, y_train, y_test = train_test_split(
    faces.data, faces.target, test_size=0.2, random_state=42
)
pca = PCA(n_components=150, svd_solver='randomized', whiten=True)
X_train_pca = pca.fit_transform(X_train)
X_test_pca = pca.transform(X_test)
classifier = SVC(kernel='rbf', class_weight='balanced')
classifier.fit(X_train_pca, y_train)
y_pred = classifier.predict(X_test_pca)`,
    questions: ['Why is dimensionality reduction important in computer vision?', 'What is the difference between the first and second principal components?', 'What information can be lost when reducing 1,000 features to 100?', 'Why should image features be centered before PCA?'],
    deliverables: ['Eigenface gallery', 'Cumulative explained variance plot', 'Classification report', 'Failure analysis of incorrect predictions'],
    references: ['https://scikit-learn.org/stable/modules/decomposition.html#pca'],
    sourceNote: 'The document specifies the LFW dataset, 150 whitened PCA components, and an RBF SVM classifier.',
  },
  {
    id: '6',
    number: '06',
    title: 'YOLOv11 Object Detection',
    theme: 'Application',
    weeks: 'Weeks 8-9',
    accent: 'blue',
    description: 'Run real-time object detection, prepare a custom dataset, and evaluate a trained YOLO model.',
    sourceFile: 'lab 6.docx',
    sourcePath: './labs/lab-6.docx',
    sourcePdfPath: './labs/lab-6.pdf',
    objective: 'Understand inference with a pretrained YOLO model, prepare and annotate a custom dataset, train a detector, and interpret evaluation metrics.',
    background: 'Object detection identifies objects and their locations using bounding boxes and class labels. YOLO performs detection in a single pipeline and can be used for both pretrained inference and custom training.',
    materials: ['Python', 'Ultralytics', 'OpenCV', 'Annotated image dataset', 'Webcam or test images'],
    prerequisites: ['Basic Python', 'Image and video handling', 'Dataset annotation concepts'],
    steps: ['Install ultralytics and opencv-python.', 'Run pretrained YOLOv11 inference on a webcam or image.', 'Collect and annotate custom images.', 'Organize images and YOLO-format labels into train and validation folders.', 'Create data.yaml with paths and class names.', 'Train, validate, and run inference with the custom model.', 'Analyze accuracy, precision, speed, and failure cases.'],
    code: `from ultralytics import YOLO

model = YOLO('yolo11n.pt')
results = model('new_image.jpg')
results[0].show()

# Training example:
# model.train(data='data.yaml', epochs=100, imgsz=640)`,
    questions: ['What is object detection, and how does it differ from classification?', 'How does a bounding box represent an object?', 'Which factors affected the model accuracy and speed in your test?'],
    deliverables: ['Detection output with labeled boxes', 'Dataset and annotation structure', 'Training metrics', 'Validation and inference results'],
    references: ['https://docs.ultralytics.com/'],
    sourceNote: 'The filename mentions YOLOV8, while the document title and instructions describe YOLOv11. The UI uses the body content title YOLOv11.',
  },
  {
    id: '7',
    number: '07',
    title: 'Image Segmentation',
    theme: 'Final output',
    weeks: 'Week 13',
    accent: 'coral',
    description: 'Compare thresholding, region-based, edge-based, and semantic segmentation techniques.',
    sourceFile: 'lab 7.docx',
    sourcePath: './labs/lab-7.docx',
    sourcePdfPath: './labs/lab-7.pdf',
    objective: 'Apply multiple segmentation methods and compare their effectiveness on simple images, textured scenes, and semantic datasets.',
    background: 'Segmentation assigns pixels to meaningful regions. Thresholding separates foreground and background, region-based methods group similar pixels, edge-based methods follow boundaries, and semantic segmentation predicts a class for every pixel using a learned model.',
    materials: ['Python', 'OpenCV', 'scikit-image', 'TensorFlow or PyTorch', 'Sample grayscale and natural images', 'PASCAL VOC, COCO, or another annotated dataset'],
    prerequisites: ['Basic image processing', 'Edge detection', 'Introductory deep learning concepts'],
    steps: ['Apply global Otsu thresholding and adaptive thresholding.', 'Implement region growing and watershed segmentation.', 'Use Canny edges to guide contour-based segmentation.', 'Run a pretrained DeepLab or U-Net model for semantic segmentation.', 'Visualize results and compare quality, complexity, and limitations.', 'Calculate IoU when ground truth is available.'],
    code: `import cv2

image = cv2.imread('sample.jpg', cv2.IMREAD_GRAYSCALE)
_, otsu = cv2.threshold(
    image, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU
)
adaptive = cv2.adaptiveThreshold(
    image, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
    cv2.THRESH_BINARY, 11, 2
)
cv2.imshow('Otsu', otsu)
cv2.imshow('Adaptive', adaptive)
cv2.waitKey(0)
cv2.destroyAllWindows()`,
    questions: ['How do thresholding, region-based, edge-based, and semantic segmentation differ?', 'Give one advantage and one limitation of each method.', 'Which method is most appropriate for a complex natural scene, and why?'],
    deliverables: ['Segmentation outputs for multiple methods', 'Qualitative or IoU comparison', 'Analysis of computational complexity and limitations'],
    references: [],
    sourceNote: 'The source filename contains the typo Segmetation and the document body labels the exercise as No. 6. The UI uses the clean sequence title Image Segmentation.',
  },
  {
    id: '8', number: '08', title: 'Color Spaces and Channel Analysis', theme: 'Extension · Color', weeks: 'Extension study', accent: 'teal',
    description: 'Separate RGB and HSV channels to see how color encoding changes image analysis.', sourceFile: 'Extension activity 08', sourcePath: '', sourcePdfPath: '',
    objective: 'Compare RGB and HSV representations and inspect how color channels can help isolate objects or regions.',
    background: 'RGB stores additive red, green, and blue components. HSV describes hue, saturation, and value, which can make color-based selection easier when illumination changes moderately.',
    materials: ['Python', 'OpenCV', 'NumPy', 'A color image with distinct regions'], prerequisites: ['Loading and displaying images', 'Basic channel indexing'],
    steps: ['Load a color image and inspect its dimensions.', 'Split the image into red, green, and blue channels.', 'Convert the image from BGR to HSV.', 'Display hue, saturation, and value separately.', 'Create a color range mask and compare it with an RGB threshold.', 'Record where each representation succeeds or fails.'],
    code: `import cv2\nimport numpy as np\n\nimage = cv2.imread('input.jpg')\nhsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)\nlower = np.array([35, 50, 40])\nupper = np.array([85, 255, 255])\nmask = cv2.inRange(hsv, lower, upper)\nresult = cv2.bitwise_and(image, image, mask=mask)\ncv2.imshow('Color selection', result)\ncv2.waitKey(0)`,
    questions: ['How do RGB and HSV describe color differently?', 'Why can HSV be useful for color thresholding?', 'What happens to a hue-based mask under different lighting?'],
    deliverables: ['RGB and HSV channel visualizations', 'A color-selection mask', 'A short comparison of false positives and missed pixels'], references: [],
    sourceNote: 'Added extension activity. It is not one of the seven supplied CSST106 laboratory documents.'
  },
  {
    id: '9', number: '09', title: 'Spatial Filtering and Image Kernels', theme: 'Extension · Filtering', weeks: 'Extension study', accent: 'blue',
    description: 'Apply neighborhood kernels to smooth noise, sharpen detail, and observe spatial frequency.', sourceFile: 'Extension activity 09', sourcePath: '', sourcePdfPath: '',
    objective: 'Use convolutional filters to compare smoothing and sharpening effects and explain the role of a kernel.',
    background: 'A spatial filter calculates each output pixel from a neighborhood around the corresponding input pixel. Kernel weights determine which local patterns are preserved, reduced, or emphasized.',
    materials: ['Python', 'OpenCV', 'NumPy', 'A noisy or textured test image'], prerequisites: ['Image arrays and pixel coordinates', 'Grayscale conversion'],
    steps: ['Load an image and optionally add controlled noise.', 'Apply a 3 × 3 averaging filter.', 'Compare it with Gaussian and median blur.', 'Apply a sharpening kernel to the original.', 'Inspect how filter size and kernel weights affect fine detail.', 'Record noise reduction and detail loss for each result.'],
    code: `import cv2\nimport numpy as np\n\nimage = cv2.imread('input.jpg')\nblurred = cv2.GaussianBlur(image, (5, 5), 0)\nkernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])\nsharpened = cv2.filter2D(image, -1, kernel)\ncv2.imshow('Blurred', blurred)\ncv2.imshow('Sharpened', sharpened)\ncv2.waitKey(0)`,
    questions: ['How does kernel size affect smoothing?', 'Which filter reduced the chosen noise while preserving edges?', 'Why can sharpening amplify noise?'],
    deliverables: ['Side-by-side filter outputs', 'Kernel values used', 'Observations about noise, edges, and detail'], references: [],
    sourceNote: 'Added extension activity. It is not one of the seven supplied CSST106 laboratory documents.'
  },
  {
    id: '10', number: '10', title: 'Thresholding and Morphological Cleanup', theme: 'Extension · Segmentation', weeks: 'Extension study', accent: 'amber',
    description: 'Build binary masks with global and adaptive thresholds, then refine their shapes.', sourceFile: 'Extension activity 10', sourcePath: '', sourcePdfPath: '',
    objective: 'Compare thresholding strategies and use morphological operations to remove small artifacts or close gaps.',
    background: 'Thresholding maps pixel intensity to a binary decision. Erosion and dilation update a foreground mask according to a structuring element; opening and closing combine these operations to clean segmented shapes.',
    materials: ['Python', 'OpenCV', 'NumPy', 'An image with uneven lighting or small foreground objects'], prerequisites: ['Grayscale images', 'Binary masks and thresholding'],
    steps: ['Convert the input to grayscale.', 'Create a global binary mask and an Otsu mask.', 'Create an adaptive threshold mask for uneven illumination.', 'Apply opening to remove isolated specks.', 'Apply closing to fill small holes or gaps.', 'Compare masks and note which details were removed or preserved.'],
    code: `import cv2\n\nimage = cv2.imread('input.jpg', cv2.IMREAD_GRAYSCALE)\n_, mask = cv2.threshold(image, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)\nkernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))\nopened = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)\ncleaned = cv2.morphologyEx(opened, cv2.MORPH_CLOSE, kernel)\ncv2.imshow('Cleaned mask', cleaned)\ncv2.waitKey(0)`,
    questions: ['When does adaptive thresholding work better than a global threshold?', 'How do opening and closing change foreground regions?', 'Which kernel shape and size fit the objects in your image?'],
    deliverables: ['Global, Otsu, and adaptive masks', 'Morphological output comparison', 'Notes on lost or repaired image details'], references: [],
    sourceNote: 'Added extension activity. It extends topics introduced in the supplied Image Segmentation brief.'
  },

];
