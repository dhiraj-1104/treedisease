
import { Link } from "react-router-dom";
import { Leaf, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ChatbotButton from "@/components/ChatbotButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Tree & Plant Disease Identification
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload an image to identify tree species or plant diseases and get detailed information.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link to="/disease-identification" className="block">
            <Card className="h-full transition-all hover:shadow-lg hover:border-green-400">
              <CardHeader className="text-center">
                <div className="mx-auto bg-green-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                  <Leaf className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-700">Disease Identification</CardTitle>
                <CardDescription>
                  Identify plant diseases and get prevention tips
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="bg-green-600 hover:bg-green-700 mt-4">
                  Identify Disease
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link to="/tree-identification" className="block">
            <Card className="h-full transition-all hover:shadow-lg hover:border-green-400">
              <CardHeader className="text-center">
                <div className="mx-auto bg-green-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                  <Trees className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-700">Tree Identification</CardTitle>
                <CardDescription>
                  Identify tree species and learn about them
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="bg-green-600 hover:bg-green-700 mt-4">
                  Identify Tree
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
      <div className="fixed bottom-0 pb-2 pl-2 text-green-700 font-bold">Developed by Team DeepVision</div>
      <ChatbotButton />
    </div>
  );
};

export default Index;
