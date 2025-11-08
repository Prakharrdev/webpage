"use client";

import { GridScan } from "../../components/GridScan";
import FlowingMenu from "../../components/FlowingMenu";

export default function TeamPage() {
  const domains = [
    {
      link: "/team/marketing",
      text: "Marketing",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"
    },
    {
      link: "/team/events",
      text: "Events",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop"
    },
    {
      link: "/team/creatives",
      text: "Creatives",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop"
    },
    {
      link: "/team/projects-research",
      text: "Projects & Research",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop"
    },
    {
      link: "/team/web-dev",
      text: "Web-Dev",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop"
    },
    {
      link: "/team/finance-registrations",
      text: "Finance & Registrations",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop"
    },
    {
      link: "/team/logistics",
      text: "Logistics",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop"
    },
    {
      link: "/team/sponsorship-curations",
      text: "Sponsorship & Curations",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop"
    }
  ];

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#8b5cf6"
          scanColor="#ff66cc"
          gridScale={0.2}
          lineJitter={0.02}
          lineThickness={1}
          scanOpacity={0.6}
          scanGlow={1.2}
          bloomIntensity={0.6}
          noiseIntensity={0.02}
        />
      </div>

      {/* FlowingMenu Container */}
      <div className="absolute inset-0 z-10">
        <FlowingMenu items={domains} />
      </div>
    </div>
  );
}
