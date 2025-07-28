// // components/ImageCropper.js
// 'use client'; // if you're using Next.js app router

// import React, { useState, useRef, useCallback } from 'react';
// import ReactCrop from 'react-image-crop';

// export default function ImageCropper() {
//   const [upImg, setUpImg] = useState(null);
//   const imgRef = useRef(null);
//   const [crop, setCrop] = useState({ unit: '%', width: 30, aspect: 1 });
//   const [previewUrl, setPreviewUrl] = useState(null);

//   const onSelectFile = (e) => {
//     if (e.target.files && e.target.files.length > 0) {
//       const reader = new FileReader();
//       reader.addEventListener('load', () => setUpImg(reader.result));
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   const onImageLoaded = useCallback((img) => {
//     imgRef.current = img;
//   }, []);

//   const onCropComplete = useCallback((crop) => {
//     if (imgRef.current && crop.width && crop.height) {
//       const canvas = document.createElement('canvas');
//       const scaleX = imgRef.current.naturalWidth / imgRef.current.width;
//       const scaleY = imgRef.current.naturalHeight / imgRef.current.height;
//       canvas.width = crop.width;
//       canvas.height = crop.height;
//       const ctx = canvas.getContext('2d');

//       ctx.drawImage(
//         imgRef.current,
//         crop.x * scaleX,
//         crop.y * scaleY,
//         crop.width * scaleX,
//         crop.height * scaleY,
//         0,
//         0,
//         crop.width,
//         crop.height
//       );

//       const base64Image = canvas.toDataURL('image/jpeg');
//       setPreviewUrl(base64Image);
//     }
//   }, []);

//   return (
//     <div>
//       <input type="file" accept="image/*" onChange={onSelectFile} />
//       {upImg && (
//         <ReactCrop
//           src={upImg}
//           crop={crop}
//           onImageLoaded={onImageLoaded}
//           onChange={(newCrop) => setCrop(newCrop)}
//           onComplete={onCropComplete}
//         />
//       )}
//       {previewUrl && (
//         <div>
//           <h3>Preview:</h3>
//           <img src={previewUrl} alt="Cropped" />
//         </div>
//       )}
//     </div>
//   );
// }
