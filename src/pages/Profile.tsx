import { useState } from "react";
import Navigation from "@/components/Navigation";
import PhotoCard from "@/components/PhotoCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, MapPin, Link as LinkIcon, Calendar } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import sample1 from "@/assets/sample-1.jpg";
import sample2 from "@/assets/sample-2.jpg";
import sample3 from "@/assets/sample-3.jpg";
import sample4 from "@/assets/sample-4.jpg";

const Profile = () => {
  const [isFollowing, setIsFollowing] = useState(false);
  const { user } = useAuth();
  
  // Sample user stats (in production, this would come from an API)
  const userStats = {
    photos: 124,
    followers: 2847,
    following: 312,
    likes: 15683
  };

  const userPhotos = [
    { id: "1", imageUrl: sample1, title: "Mountain Vista", author: user?.name || "User", likes: 234, height: 400 },
    { id: "2", imageUrl: sample2, title: "Urban Geometry", author: user?.name || "User", likes: 189, height: 300 },
    { id: "3", imageUrl: sample3, title: "Street Art", author: user?.name || "User", likes: 312, height: 350 },
    { id: "4", imageUrl: sample4, title: "Ocean Sunset", author: user?.name || "User", likes: 445, height: 300 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          {/* Banner */}
          <div className="h-48 md:h-64 w-full bg-gradient-hero rounded-2xl mb-6" />
          
          {/* Profile Info */}
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-20 md:-mt-16 px-4">
            <img 
              src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} 
              alt={user?.name || "User"}
              className="h-32 w-32 md:h-40 md:w-40 rounded-full border-4 border-background shadow-xl"
            />
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold">{user?.name || "User"}</h1>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
              
              <p className="text-foreground max-w-2xl">
                {user?.bio || "Photography enthusiast capturing moments that matter 📸 | Travel & Nature"}
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {user?.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {user.location}
                  </span>
                )}
                {user?.website && (
                  <span className="flex items-center gap-1">
                    <LinkIcon className="h-4 w-4" />
                    {user.website}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined {user?.memberSince}
                </span>
              </div>

              {/* Stats */}
              <div className="flex gap-6 text-sm">
                <div>
                  <span className="font-bold text-foreground">{userStats.photos}</span>
                  <span className="text-muted-foreground"> Photos</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">{userStats.followers}</span>
                  <span className="text-muted-foreground"> Followers</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">{userStats.following}</span>
                  <span className="text-muted-foreground"> Following</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">{userStats.likes}</span>
                  <span className="text-muted-foreground"> Likes</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant={isFollowing ? "outline" : "default"}
                onClick={() => setIsFollowing(!isFollowing)}
              >
                {isFollowing ? "Following" : "Follow"}
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="photos">Photos</TabsTrigger>
            <TabsTrigger value="collections">Collections</TabsTrigger>
            <TabsTrigger value="liked">Liked</TabsTrigger>
          </TabsList>
          
          <TabsContent value="photos" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {userPhotos.map((photo) => (
                <PhotoCard key={photo.id} {...photo} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="collections">
            <div className="text-center py-12 text-muted-foreground">
              No collections yet
            </div>
          </TabsContent>
          
          <TabsContent value="liked">
            <div className="text-center py-12 text-muted-foreground">
              No liked photos yet
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
