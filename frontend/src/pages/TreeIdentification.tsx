
import { useState } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import UploadArea from "@/components/UploadArea";
import TreeResult from "@/components/TreeResult";
import ChatbotButton from "@/components/ChatbotButton";

const TreeIdentification = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(uploadedFile);
  };

  const handleSubmit = () => {
    if (!file) return;
    
    setIsLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    
    // Simulate API call for tree identification
    setTimeout(() => {
      //Api Call
      fetch("http://localhost:8000/predict/species", {
        method: "POST",
        body: formData,
        // Don't set Content-Type manually; browser will handle it for FormData
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("API Response:", data);
          setResult({
            name: data['class'],
            scientificName: data['Scientific Name'],
            confidence: data['confidence'] * 100,
            info: data['Description'],
            characteristics: data['Charateristics'],
            origin: data['Origin'],
            uses:data['Uses']
          })
        })
        .catch((error) => {
          console.error("Upload failed:", error);
        });
      // Mock result data
      // setResult({
      //   name: "Red Maple",
      //   scientificName: "Acer rubrum",
      //   confidence: 93,
      //   info: "The Red Maple is one of the most common and widespread deciduous trees of eastern and central North America. It grows to a medium to large size, and its leaves turn a brilliant red in autumn.",
      //   characteristics: [
      //     "Height: 40-60 feet (12-18 m)",
      //     "Leaf Shape: Palmate with 3-5 lobes",
      //     "Bark: Smooth and light gray when young, furrowed with age",
      //     "Flowers: Red, appearing in early spring",
      //     "Growth Rate: Medium to fast"
      //   ],
      //   origin: "Native to eastern North America",
      //   uses: "Red Maple is used for furniture, flooring, musical instruments, and as an ornamental landscape tree. Its sap can be used to produce maple syrup, though sugar maple is preferred."
      // });
      
      setIsLoading(false);
    }, 2000);
  };

  const resetUpload = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-green-700 hover:text-green-800">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Tree Species Identification
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload an image of a tree or its leaves to identify the species and learn about its characteristics.
          </p>
        </div>

        {!result ? (
          <div className="max-w-xl mx-auto">
            <UploadArea 
              onFileUpload={handleFileUpload} 
              file={file}
              preview={preview}
              acceptedFileTypes={{
                'image/jpeg': ['.jpg', '.jpeg'],
                'image/png': ['.png']
              }}
            />
            
            {file && (
              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleSubmit} 
                  disabled={isLoading}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Identify Tree
                    </>
                  )}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={resetUpload}
                  disabled={isLoading}
                >
                  Reset
                </Button>
              </div>
            )}
          </div>
        ) : (
          <TreeResult 
            result={result} 
            imageSrc={preview as string} 
            onReset={resetUpload}
          />
        )}
      </div>
      <div className="fixed bottom-0 pb-2 pl-2 text-green-700 font-bold">Developed by Team DeepVision</div>
      <ChatbotButton />
    </div>
  );
};

export default TreeIdentification;
