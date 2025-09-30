import { useState } from "react";
import { Heart, Bookmark, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import defaultAvatar from "@/assets/default-avatar.jpg";

interface PhotoCardProps {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  authorAvatar?: string;
  likes: number;
  height?: number;
}

const PhotoCard = ({ 
  imageUrl, 
  title, 
  author, 
  authorAvatar = defaultAvatar,
  likes, 
  height = 300 
}: PhotoCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <div 
      className="group relative overflow-hidden rounded-xl bg-card shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
      style={{ height: `${height}px` }}
      onMouseEnter={() => setShowOverlay(true)}
      onMouseLeave={() => setShowOverlay(false)}
    >
      <img 
        src={imageUrl} 
        alt={title}
        className="h-full w-full object-cover"
      />
      
      <div className={cn(
        "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300",
        showOverlay ? "opacity-100" : "opacity-0"
      )}>
        {/* Top Actions */}
        <div className="absolute top-3 right-3 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className={cn(
              "h-8 w-8 rounded-full transition-all",
              isSaved && "bg-primary text-primary-foreground"
            )}
            onClick={(e) => {
              e.stopPropagation();
              setIsSaved(!isSaved);
            }}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </Button>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <img 
                src={authorAvatar} 
                alt={author}
                className="h-8 w-8 rounded-full border-2 border-white"
              />
              <span className="text-sm font-medium text-white">{author}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Download className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className={cn(
                  "h-8 w-8 rounded-full transition-all",
                  isLiked ? "bg-destructive hover:bg-destructive text-white" : "bg-white/20 hover:bg-white/30 text-white"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLiked(!isLiked);
                }}
              >
                <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-white">
            <h3 className="font-semibold text-sm">{title}</h3>
            <span className="text-xs flex items-center gap-1">
              <Heart className="h-3 w-3" />
              {likes + (isLiked ? 1 : 0)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
