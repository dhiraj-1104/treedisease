
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, AlertCircle } from 'lucide-react';

interface UploadAreaProps {
  onFileUpload: (file: File) => void;
  file: File | null;
  preview: string | null;
  acceptedFileTypes: Record<string, string[]>;
}

const UploadArea = ({ onFileUpload, file, preview, acceptedFileTypes }: UploadAreaProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: acceptedFileTypes,
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  return (
    <div 
      {...getRootProps()} 
      className={`
        border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors
        ${isDragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400 hover:bg-green-50'}
        ${isDragReject ? 'border-red-500 bg-red-50' : ''}
      `}
    >
      <input {...getInputProps()} />
      
      {preview ? (
        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-sm mx-auto">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-auto rounded-lg shadow-md" 
            />
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Click or drag to replace the image
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 p-4 bg-green-100 rounded-full">
            {isDragReject ? (
              <AlertCircle className="h-10 w-10 text-red-500" />
            ) : (
              <Upload className="h-10 w-10 text-green-600" />
            )}
          </div>
          
          {isDragReject ? (
            <p className="text-red-500 font-medium">
              This file type is not supported!
            </p>
          ) : (
            <>
              <p className="text-lg font-medium text-gray-700">
                Drag and drop your image here
              </p>
              <p className="mt-2 text-sm text-gray-500">
                or click to browse from your computer
              </p>
              <p className="mt-4 text-xs text-gray-400">
                Supported formats: JPG, JPEG, PNG (max 5MB)
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadArea;
