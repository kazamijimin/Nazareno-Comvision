export const completedWork = {
  '1': {
    result: 'The report describes loading an image and changing it with grayscale conversion, pixel edits, cropping, resizing, and rotation. It records the BGR channel order used by OpenCV.',
    questions: [
      { question: 'How are digital images represented and changed?', answer: 'Images are stored as arrays of pixel values. Programs can change these values or rearrange them. Cropping selects an area, resizing changes the number of pixels, and rotating changes the picture orientation.' },
      { question: 'Why are pixel values and color channels important?', answer: 'Pixel values control image brightness and color. The three BGR channels tell OpenCV which color value belongs to each pixel; mixing up the order can make colors look wrong.' },
      { question: 'Where can image processing be used in real life?', answer: 'Basic operations are useful for photo editing, document scanning, medical images, and preparing pictures for face detection or object recognition.' },
    ],
    conclusion: 'The report concludes that OpenCV can read and change the pixels of a digital image.',
    caveats: [],
  },
  '2': {
    result: 'The camera sample measured 512 × 512 pixels. With the chosen Canny thresholds, 8,212 pixels appeared in the edge map. Small details and texture added extra edge responses, especially in Sobel.',
    questions: [
      { question: 'How do the Sobel and Canny edge maps differ?', answer: 'Sobel measures brightness changes in the x and y directions and produces a grayscale map with some thick edges. Canny uses suppression and two thresholds to keep sharper, thinner outlines. In the sample, Canny made the main outlines clearer while Sobel showed more gradual changes.' },
    ],
    conclusion: 'Sobel is useful for checking brightness changes, while Canny is better for thin object outlines. Preprocessing matters because noise can create unwanted edges.',
    caveats: ['Changing the blur size or Canny thresholds changes the result.'],
  },
  '3': {
    result: 'The input image intensity standard deviation was 31.50. It rose to 81.02 after global equalization and 49.52 after CLAHE. Global equalization gave stronger overall contrast; CLAHE kept local details more balanced, though noise became more visible.',
    questions: [
      { question: 'What is histogram equalization?', answer: 'It redistributes pixel intensity values to improve the overall contrast of an image.' },
      { question: 'Why use histogram equalization?', answer: 'It can make details easier to see when an image is too dark, too bright, or has a narrow range of gray levels.' },
      { question: 'How does histogram equalization work?', answer: 'It counts how often each intensity appears, forms a cumulative distribution, and maps old intensity values across the available range.' },
      { question: 'How does CLAHE work?', answer: 'CLAHE equalizes small image tiles separately and limits histogram peaks to reduce excessive amplification, then blends the tiles smoothly.' },
      { question: 'Give a real-world application.', answer: 'It can improve low-contrast medical images or security-camera footage. The enhanced image still needs careful interpretation because enhancement can also change the appearance of noise.' },
    ],
    conclusion: 'Contrast enhancement can improve visibility, but no single method works best for every image. Global equalization changes the whole image; CLAHE is more useful when lighting varies across regions.',
    caveats: ['Standard deviation is only a rough indicator of contrast, not a complete measure of image quality.'],
  },
  '4': {
    result: 'On a rotated sample, SIFT detected 700 keypoints in each image and produced 379 ratio-test matches. ORB detected 700 keypoints in each image and produced 376 passing matches. SURF and U-SURF code was included, but the installed OpenCV build did not provide the required SURF support.',
    questions: [
      { question: 'What does the Hessian threshold do to the keypoint count?', answer: 'A higher Hessian threshold usually gives fewer keypoints because it keeps stronger responses. A lower threshold usually finds more points, including weaker or less reliable ones.' },
      { question: 'What are SURF descriptors used for?', answer: 'Descriptors numerically describe the image area around a keypoint. They let a computer compare the same object or scene across images, even when viewpoint or size changes.' },
      { question: 'How does SURF compare with SIFT and ORB?', answer: 'SURF and SIFT use detailed floating-point descriptors for robust matching. ORB uses compact binary descriptors and is generally lighter and faster. Actual speed and match quality depend on the scene, settings, and implementation, so they should be measured.' },
    ],
    conclusion: 'Keypoints locate distinctive image parts, while descriptors make matching possible. SIFT and ORB found matches in the rotated sample. SURF and U-SURF need a compatible OpenCV build before experimental comparison.',
    caveats: ['The reported match counts depend on the detector limits, image, rotation, and ratio threshold; they do not establish which method is more accurate.'],
  },
  '5': {
    result: 'In an offline demonstration using a separate 200-image face subset, the first 35 components explained about 95.02% of the variance. This is not the required LFW result.',
    questions: [
      { question: 'How many components retain 90% of the variance?', answer: 'Use the cumulative explained-variance plot and find the first point that reaches 90%. The offline demonstration reached about 95.02% with 35 components, but the exact LFW value still needs to be calculated from the LFW training data.' },
      { question: 'How do the first and last eigenfaces differ?', answer: 'Early components often capture broad variation such as lighting, face position, head shape, or shadows. Later components tend to capture finer, less dominant contrasts. The report says the last three LFW eigenfaces need to be inspected before making a specific claim.' },
      { question: 'What is whitening, and why use it before an SVM?', answer: 'Whitening scales each projected component by the inverse of its standard deviation, giving transformed dimensions approximately unit variance. It can stop the largest-variance directions from dominating an RBF SVM, though it may amplify noise in low-variance directions.' },
      { question: 'Why might an eigenface model make mistakes?', answer: 'Changes in illumination, head angle, expression, glasses, or occlusion can move a face away from the expected PCA representation. The report calls for inspecting actual misclassified test faces before deciding what caused an error.' },
      { question: 'Why is dimensionality reduction important?', answer: 'It makes high-dimensional image data easier and faster to process, can reduce noise, and may help avoid overfitting when there are fewer samples than features.' },
      { question: 'How do the first and second principal components differ?', answer: 'The first captures the greatest variance in centered data. The second captures the greatest remaining variance while staying perpendicular to the first.' },
      { question: 'What may be lost when reducing 1,000 features to 100?', answer: 'Small variations and fine details represented by the discarded components may be lost, including useful information.' },
      { question: 'How can PCA be used for face recognition?', answer: 'Convert faces to vectors, find eigenfaces from training data, project new faces into the lower-dimensional space, and classify the projected vectors with a method such as SVM.' },
      { question: 'Why center image features before PCA?', answer: 'Subtracting the mean makes PCA measure variation around the average face instead of treating overall average pixel brightness as a principal direction.' },
    ],
    conclusion: 'PCA summarizes high-dimensional images with fewer features, and the projections can be classified instead of using raw pixels.',
    caveats: ['The exact LFW variance threshold, recognition score, and misclassified examples were not verified in the report and need the LFW notebook run.'],
  },
  '6': {
    result: 'The report explains YOLO inference and custom-dataset preparation. It does not provide a verified custom-model accuracy figure.',
    questions: [
      { question: 'How is object detection different from image classification?', answer: 'Classification assigns a label to the whole picture. Object detection also locates separate objects with bounding boxes and labels. For a road image, classification might say “traffic scene,” while detection can mark individual cars, a person, and a traffic light with confidence scores.' },
    ],
    conclusion: 'YOLO identifies object categories and locations. Preparing labels and splitting data into training and validation sets are important before custom training. Accuracy claims should come from real validation results, not a manually drawn example.',
    caveats: ['No validated custom-model accuracy is claimed.'],
  },
  '7': {
    result: 'On the generated synthetic practice image, Otsu selected a threshold of 138 and reached an IoU of 1.000 against the known mask. Adaptive thresholding marked extra areas; region growing depended on its seed and similarity limit; watershed helped separate touching areas.',
    questions: [
      { question: 'Thresholding: what is its advantage and limitation?', answer: 'Thresholding separates pixels by intensity. It is simple and quick for high-contrast images, but shadows or uneven lighting can cause errors.' },
      { question: 'Region-based methods: what are their advantage and limitation?', answer: 'Region growing groups neighboring pixels with similar properties, while watershed uses image topology and markers. They can produce connected regions, but depend on seed or marker selection and may over-segment noise.' },
      { question: 'Edge-based methods: what are their advantage and limitation?', answer: 'They use brightness changes and boundaries to outline shapes. They describe objects clearly when boundaries are strong, but weak edges and noise can create broken or false boundaries.' },
      { question: 'Semantic segmentation: what are its advantage and limitation?', answer: 'A trained model predicts a class for every pixel, giving detailed scene understanding. It needs labeled data and more computing resources, and may fail on unfamiliar images.' },
    ],
    conclusion: 'Simple segmentation methods work well on uncomplicated images, while natural scenes often need more advanced methods. Comparing outputs and IoU helps when reliable ground truth is available.',
    caveats: ['The IoU 1.000 result applies only to the simple synthetic image. The hand-labeled class-mask figure is not a pretrained DeepLabV3 result; the model output still needs to be run.'],
  },
};
