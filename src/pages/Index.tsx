import { useState } from "react";
import Navigation from "@/components/Navigation";
import PhotoCard from "@/components/PhotoCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import sample1 from "@/assets/sample-1.jpg";
import sample2 from "@/assets/sample-2.jpg";
import sample3 from "@/assets/sample-3.jpg";
import sample4 from "@/assets/sample-4.jpg";
import sample5 from "@/assets/sample-5.jpg";
import sample6 from "@/assets/sample-6.jpg";

const Index = () => {
  const [activeTab, setActiveTab] = useState("for-you");

  // Sample photos data - in a real app, this would come from an API
  const photos = [
    { id: "1", imageUrl: sample1, title: "Mountain Vista", author: "Sarah Chen", likes: 234, height: 400 },
    { id: "2", imageUrl: sample2, title: "Urban Geometry", author: "Mike Johnson", likes: 189, height: 300 },
    { id: "3", imageUrl: sample3, title: "Street Art", author: "Alex Rivers", likes: 312, height: 350 },
    { id: "4", imageUrl: sample4, title: "Ocean Sunset", author: "Emma Davis", likes: 445, height: 300 },
    { id: "5", imageUrl: sample5, title: "Morning Dew", author: "Chris Park", likes: 567, height: 400 },
    { id: "6", imageUrl: sample6, title: "City Lights", author: "Jordan Lee", likes: 298, height: 280 },
    { id: "7", imageUrl: sample1, title: "Alpine Peaks", author: "Sarah Chen", likes: 421, height: 380 },
    { id: "8", imageUrl: sample3, title: "Color Burst", author: "Alex Rivers", likes: 356, height: 320 },
    { id: "9", imageUrl: sample5, title: "Nature's Art", author: "Chris Park", likes: 489, height: 360 },
    { id: "10", imageUrl: sample2, title: "Modern Lines", author: "Mike Johnson", likes: 201, height: 300 },
    { id: "11", imageUrl: sample4, title: "Golden Hour", author: "Emma Davis", likes: 534, height: 340 },
    { id: "12", imageUrl: sample6, title: "Night Scene", author: "Jordan Lee", likes: 276, height: 290 },
  ];

  const categories = [
    "All", "Nature", "Architecture", "Portrait", "Street", "Abstract", "Travel", "Animals"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-6">
        {/* Feed Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-6">
          <TabsList className="w-full md:w-auto">
            <TabsTrigger value="for-you">For You</TabsTrigger>
            <TabsTrigger value="following">Following</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant="secondary"
              size="sm"
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Masonry Grid - Pinterest Style */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {photos.map((photo) => (
            <div key={photo.id} className="break-inside-avoid">
              <PhotoCard {...photo} />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <Button variant="outline" size="lg">
            Load More Photos
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
