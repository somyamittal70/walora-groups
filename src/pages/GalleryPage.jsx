import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, Play, X, Images, Video } from "lucide-react";
import video1 from "../assets/video/video1.mp4";
import video2 from "../assets/video/video2.mp4";
import img1 from "../assets/video/img1.jpeg";

const IMAGES_GALLERY = [
  {
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    label: "Signature Luxury Farm Villa",
    cat: "Farmhouse",
  },
  {
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    label: "Vista Estate",
    cat: "Villa",
  },
  {
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    label: "Grand Interiors",
    cat: "Interiors",
  },
  {
    img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",
    label: "Private Pool & Deck",
    cat: "Amenities",
  },
  {
    img: "https://images.unsplash.com/photo-1566666688337-de1fb36edd3c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdyZWVuJTIwbWFub3J8ZW58MHx8MHx8fDA%3D",
    label: "The Green Manor",
    cat: "Farmhouse",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661962493427-910e3333cf5a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFzdGVyJTIwc3VpdGV8ZW58MHx8MHx8fDA%3D",
    label: "Master Suite",
    cat: "Interiors",
  },
  {
    img: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=900&q=80",
    label: "Curated Gardens",
    cat: "Exterior",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1675745329378-5573c360f69f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmVzb3J0JTIwc3R5bGUlMjByb29tfGVufDB8fDB8fHww",
    label: "Resort-Style Room",
    cat: "Interior",
  },
  {
    img: "https://images.unsplash.com/photo-1711114378455-b1f479d94a19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2x1YmhvdXNlfGVufDB8fDB8fHww0",
    label: "Clubhouse & Gym",
    cat: "Amenities",
  },
  {
    img: "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?auto=format&fit=crop&w=900&q=80",
    label: "The Ivory Court",
    cat: "Farmhouse",
  },
  {
    img: "https://media.istockphoto.com/id/1184455944/photo/race-horse-on-the-grass-track.jpg?s=612x612&w=0&k=20&c=fO_7sYv575hkgx44_DkhTQQImscfJPi8SeAyNlmkBVQ=",
    label: "Horse Riding Track",
    cat: "Lifestyle",
  },
  {
    img: "https://media.istockphoto.com/id/601122142/photo/crop-of-sun-kissed-mango-fruit-ripening-on-tree.jpg?s=612x612&w=0&k=20&c=LWqDqwt6SV5ye5WQs8M3xUmqiQNgLxu41HWxj4LvEEs=",
    label: "Mango & Guava Orchard",
    cat: "Nature",
  },
];

const VIDEOS_GALLERY = [
  {
    video: video1,
    thumbnail: img1,
    label: "Luxury Farm Villa",
    cat: "Villa",
  },
  {
    video: video2,
    thumbnail:
      "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?auto=format&fit=crop&w=900&q=80",
    label: "Bollywood AeroCity Resorts",
    cat: "Farmhouse",
  },
];

// Video Player Modal
const VideoModal = ({ video, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: "rgba(0,0,0,0.95)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 text-white hover:text-[#D4AF37] transition-colors"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              zIndex: 101,
            }}
          >
            <X size={32} />
          </button>

          {/* Video Player */}
          <video
            src={video}
            controls
            autoPlay
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "8px",
              maxHeight: "80vh",
            }}
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("photos");
  const [playingVideo, setPlayingVideo] = useState(null);
  const currentGallery =
    activeTab === "photos" ? IMAGES_GALLERY : VIDEOS_GALLERY;
  const isVideo = activeTab === "videos";

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[280px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1A202C]/75" />
        </div>
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 w-full">
          <h1 className="font-[Cormorant_Garamond] text-4xl sm:text-5xl lg:text-7xl font-light text-white">
            GALLERY
          </h1>
          <p className="mt-3 max-w-2xl text-white/80 font-[Jost] text-sm sm:text-base md:text-lg leading-relaxed">
            A curated visual journey through Bollywood AeroCity Resorts —
            premium green estates, farm villas, and amenities near Noida
            International Airport.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F7FAFC]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toggle Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "32px",
              alignItems: "center",
            }}
          >
            {/* Premium Toggle Buttons */}
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "40px",
    alignItems: "center",
  }}
>
  {/* Photos Button */}
  <motion.button
    onClick={() => setActiveTab("photos")}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    style={{
      padding: "14px 28px",
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      border: "none",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      cursor: "pointer",
      transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
      background:
        activeTab === "photos"
          ? "linear-gradient(135deg, #D4AF37 0%, #E8C547 100%)"
          : "rgba(212, 175, 55, 0.08)",
      color: activeTab === "photos" ? "#fff" : "#D4AF37",
      boxShadow:
        activeTab === "photos"
          ? "0 8px 24px rgba(212, 175, 55, 0.35), inset 0 1px 0 rgba(255,255,255,0.3)"
          : "0 4px 12px rgba(212, 175, 55, 0.12)",
      backdropFilter: "blur(10px)",
      border:
        activeTab === "photos"
          ? "1.5px solid rgba(255,255,255,0.4)"
          : "1.5px solid rgba(212, 175, 55, 0.3)",
      position: "relative",
      overflow: "hidden",
    }}
    onMouseEnter={(e) => {
      if (activeTab !== "photos") {
        e.currentTarget.style.background = "rgba(212, 175, 55, 0.15)";
        e.currentTarget.style.boxShadow =
          "0 8px 24px rgba(212, 175, 55, 0.25)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }
    }}
    onMouseLeave={(e) => {
      if (activeTab !== "photos") {
        e.currentTarget.style.background = "rgba(212, 175, 55, 0.08)";
        e.currentTarget.style.boxShadow =
          "0 4px 12px rgba(212, 175, 55, 0.12)";
        e.currentTarget.style.transform = "translateY(0)";
      }
    }}
  >
    <span style={{ display: "flex", alignItems: "center" }}>
      <Images size={16} />
    </span>
    <span>Photos</span>
    {activeTab === "photos" && (
      <motion.div
        layoutId="activeIndicator"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "rgba(255,255,255,0.6)",
          borderRadius: "2px 2px 0 0",
        }}
        transition={{ duration: 0.3 }}
      />
    )}
  </motion.button>

  {/* Videos Button */}
  <motion.button
    onClick={() => setActiveTab("videos")}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    style={{
      padding: "14px 28px",
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      border: "none",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      cursor: "pointer",
      transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
      background:
        activeTab === "videos"
          ? "linear-gradient(135deg, #D4AF37 0%, #E8C547 100%)"
          : "rgba(212, 175, 55, 0.08)",
      color: activeTab === "videos" ? "#fff" : "#D4AF37",
      boxShadow:
        activeTab === "videos"
          ? "0 8px 24px rgba(212, 175, 55, 0.35), inset 0 1px 0 rgba(255,255,255,0.3)"
          : "0 4px 12px rgba(212, 175, 55, 0.12)",
      backdropFilter: "blur(10px)",
      border:
        activeTab === "videos"
          ? "1.5px solid rgba(255,255,255,0.4)"
          : "1.5px solid rgba(212, 175, 55, 0.3)",
      position: "relative",
      overflow: "hidden",
    }}
    onMouseEnter={(e) => {
      if (activeTab !== "videos") {
        e.currentTarget.style.background = "rgba(212, 175, 55, 0.15)";
        e.currentTarget.style.boxShadow =
          "0 8px 24px rgba(212, 175, 55, 0.25)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }
    }}
    onMouseLeave={(e) => {
      if (activeTab !== "videos") {
        e.currentTarget.style.background = "rgba(212, 175, 55, 0.08)";
        e.currentTarget.style.boxShadow =
          "0 4px 12px rgba(212, 175, 55, 0.12)";
        e.currentTarget.style.transform = "translateY(0)";
      }
    }}
  >
    <span style={{ display: "flex", alignItems: "center" }}>
      <Video size={16} />
    </span>
    <span>Videos</span>
    {activeTab === "videos" && (
      <motion.div
        layoutId="activeIndicator"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "rgba(255,255,255,0.6)",
          borderRadius: "2px 2px 0 0",
        }}
        transition={{ duration: 0.3 }}
      />
    )}
  </motion.button>
</div>
          </div>

          {/* Images/Videos Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4"
          >
            {currentGallery.map((item, i) => (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="group relative overflow-hidden cursor-pointer break-inside-avoid rounded-lg"
                onClick={() => isVideo && setPlayingVideo(item.video)}
              >
                {/* Thumbnail */}
                <img
                  src={isVideo ? item.thumbnail : item.img}
                  alt={item.label}
                  className="w-full object-cover h-48 sm:h-56 lg:h-64 transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#1A202C]/0 group-hover:bg-[#1A202C]/55 transition-all duration-500 flex flex-col items-center justify-center gap-1">
                  {/* Play Icon for Videos */}
                  {isVideo ? (
                    <motion.div
                      className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ scale: 1.2 }}
                    >
                      <Play
                        size={16}
                        className="text-[#1A202C] ml-1"
                        style={{ color: "#1A202C" }}
                      />
                    </motion.div>
                  ) : (
                    <ZoomIn
                      size={22}
                      className="text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: "#D4AF37" }}
                    />
                  )}

                  {/* Text */}
                  {item.label && (
                    <span className="text-white text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.label}
                    </span>
                  )}
                  {item.cat && (
                    <span className="text-[#D4AF37] text-[9px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.cat}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      {playingVideo && (
        <VideoModal
          video={playingVideo}
          onClose={() => setPlayingVideo(null)}
        />
      )}
    </>
  );
};

export default Gallery;