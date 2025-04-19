import { useState } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import UploadArea from "@/components/UploadArea";
import DiseaseResult from "@/components/DiseaseResult";
import ChatbotButton from "@/components/ChatbotButton";

const DiseaseIdentification = () => {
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

    // Simulate API call for disease identification
    setTimeout(() => {
      //api call
      fetch("http://localhost:8000/predict/disease", {
        method: "POST",
        body: formData,
        // Don't set Content-Type manually; browser will handle it for FormData
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("API Response:", data);
          setResult({
            name: data['disease'],
            scientificName: data['Scientific Name'],
            confidence: data['confidence'] * 100,
            info: data['Description'],
            prevention: data['Prevention Methods'],
            fertilization: data['Fertilization Tips']
          })
        })
        .catch((error) => {
          console.error("Upload failed:", error);
        });
      // Mock result data
      // setResult({
      //   name: "Tomato Late Blight",
      //   scientificName: "Phytophthora infestans",
      //   confidence: 87,
      //   info: "Late blight is a devastating disease that affects tomatoes and potatoes. It spreads rapidly in cool, wet conditions and can destroy crops within days.",
      //   prevention: [
      //     "Use resistant varieties when available",
      //     "Ensure good air circulation between plants",
      //     "Avoid overhead watering; water at the base instead",
      //     "Apply fungicides preventively in high-risk periods",
      //   ],
      //   fertilization:
      //     "Use a balanced fertilizer lower in nitrogen to avoid excessive leaf growth. Consider adding calcium to prevent blossom end rot, which can make plants more susceptible to disease.",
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
          <Link
            to="/"
            className="inline-flex items-center text-green-700 hover:text-green-800"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Plant Disease Identification
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload an image of a plant showing signs of disease to identify the
            problem and get prevention tips.
          </p>
        </div>

        {!result ? (
          <div className="max-w-xl mx-auto">
            <UploadArea
              onFileUpload={handleFileUpload}
              file={file}
              preview={preview}
              acceptedFileTypes={{
                "image/jpeg": [".jpg", ".jpeg"],
                "image/png": [".png"],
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
                      Identify Disease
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
          <DiseaseResult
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

export default DiseaseIdentification;
