
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Leaf, Shield, Sprout } from "lucide-react";

interface DiseaseResultProps {
  result: {
    name: string;
    scientificName: string;
    confidence: number;
    info: string;
    prevention: string[];
    fertilization: string;
  };
  imageSrc: string;
  onReset: () => void;
}

const DiseaseResult = ({ result, imageSrc, onReset }: DiseaseResultProps) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="flex justify-center items-center">
          <Card>
            <CardContent className="p-4">
              <img 
                src={imageSrc} 
                alt={result.name} 
                className="w-full h-auto rounded-lg"
              />
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-green-800">{result.name}</h2>
            <p className="text-lg italic text-gray-600">{result.scientificName}</p>
            <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Confidence: {result.confidence}%
            </div>
          </div>
          
          <div>
            <p className="text-gray-700">{result.info}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-700 flex items-center mb-2">
              <Shield className="mr-2 h-5 w-5" />
              Prevention Methods
            </h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {Array.isArray(result?.prevention) && result?.prevention.map((method, index) => (
                <li key={index}>{method}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-700 flex items-center mb-2">
              <Sprout className="mr-2 h-5 w-5" />
              Fertilization Tips
            </h3>
            <p className="text-gray-700">{result.fertilization}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Button 
          onClick={onReset}
          className="bg-green-600 hover:bg-green-700"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Identify Another Disease
        </Button>
      </div>
      
    </div>
    
  );
};

export default DiseaseResult;
