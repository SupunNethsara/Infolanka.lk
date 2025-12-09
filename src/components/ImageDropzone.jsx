import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X } from 'lucide-react';

const ImageDropzone = ({ onDrop, files, onRemove, isMulti = false }) => {
  const handleDrop = useCallback(
    (acceptedFiles) => {
      onDrop(acceptedFiles);
    },
    [onDrop]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept: { 'image/*': ['.jpeg', '.png', '.jpg', '.gif', '.webp'] },
    multiple: isMulti,
  });

  const fileList = Array.isArray(files) ? files : files ? [files] : [];

  return (
    <div>
      <div
        {...getRootProps()}
        className={`relative p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300 ${
          isDragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center text-center text-gray-500">
          <UploadCloud className="w-12 h-12 mb-3" />
          {isDragActive ? (
            <p className="text-lg font-semibold text-green-600">Drop the files here ...</p>
          ) : (
            <p className="text-lg">Drag & drop some files here, or click to select files</p>
          )}
          <p className="text-sm">Images only, up to 5MB</p>
        </div>
      </div>
      {fileList.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {fileList.map((file, index) => (
            <div key={index} className="relative group aspect-square">
              <img
                src={typeof file === 'string' ? file : URL.createObjectURL(file)}
                alt={`preview ${index}`}
                className="w-full h-full object-cover rounded-lg shadow-md"
                onLoad={() => {
                  if (typeof file !== 'string') {
                    URL.revokeObjectURL(file.preview);
                  }
                }}
              />
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageDropzone;