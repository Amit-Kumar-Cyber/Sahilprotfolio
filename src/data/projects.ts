export interface Project {
  slug: string;
  title: string;
  tech: string;
  image: string;
  description: string;
  heroVideo?: string;
  wireframeImage?: string;
  pbrMaps?: { name: string; src: string }[];
  stats?: {
    polyCount: string;
    textureRes: string;
    drawCalls: string;
  };
  postMortem?: string;
}

export const projects: Project[] = [
  {
    slug: "neon-synthesis",
    title: "Neon Synthesis",
    tech: "Unreal Engine 5",
    image: "/projects/neon.png",
    description: "Futuristic cyberpunk environment with greybox-to-render transitions.",
    heroVideo: "/projects/neon-hero.mp4",
    wireframeImage: "/projects/neon.png", // Using main image as fallback
    pbrMaps: [
      { name: "Albedo", src: "/projects/neon.png" },
      { name: "Normal", src: "/projects/neon.png" },
      { name: "Roughness", src: "/projects/neon.png" },
      { name: "Metallic", src: "/projects/neon.png" },
    ],
    stats: {
      polyCount: "1.2M Tris",
      textureRes: "4K PBR",
      drawCalls: "Optimized (Nanite)"
    },
    postMortem: "The challenge was creating a cinematic cyberpunk environment using Nanite in UE5. I focused on modular asset creation and high-accuracy path tracing for the final beauty shots."
  },
  {
    slug: "organic-breach",
    title: "Organic Breach",
    tech: "ZBrush / Nuke",
    image: "/projects/organic.png",
    description: "Macro biomechanical textures with Nuke compositing node overlays.",
    wireframeImage: "/projects/organic.png",
    pbrMaps: [
      { name: "Albedo", src: "/projects/organic.png" },
      { name: "SSS Map", src: "/projects/organic.png" },
      { name: "Displacement", src: "/projects/organic.png" },
      { name: "Normal", src: "/projects/organic.png" },
    ],
    stats: {
      polyCount: "450k Tris",
      textureRes: "8K Textures",
      drawCalls: "VFX Render Pipeline"
    },
    postMortem: "Developing organic textures required a deep understanding of subsurface scattering and complex AOVs. I used Nuke to composite topology line overlays for a technical look."
  },
  {
    slug: "the-levitation",
    title: "The Levitation",
    tech: "After Effects",
    image: "/projects/levitation.png",
    description: "Physics-defying vintage car in a high-speed desert particle sim.",
    wireframeImage: "/projects/levitation.png",
    pbrMaps: [
      { name: "Diffuse", src: "/projects/levitation.png" },
      { name: "Specular", src: "/projects/levitation.png" },
      { name: "Motion Vector", src: "/projects/levitation.png" },
      { name: "Depth", src: "/projects/levitation.png" },
    ],
    stats: {
      polyCount: "N/A (Comp)",
      textureRes: "4K RAW",
      drawCalls: "AE / FumeFX"
    },
    postMortem: "This project pushed FumeFX particle simulations in a sand-filled environment. The key was balancing motion blur with particle density for a realistic 'grit' feel."
  },
  {
    slug: "structural-void",
    title: "Structural Void",
    tech: "3ds Max / V-Ray",
    image: "/projects/void.png",
    description: "Brutalist architecture shattering into gravity-defying geometry.",
    wireframeImage: "/projects/void.png",
    pbrMaps: [
      { name: "Concrete", src: "/projects/void.png" },
      { name: "Fracture Map", src: "/projects/void.png" },
      { name: "Normal", src: "/projects/void.png" },
      { name: "Roughness", src: "/projects/void.png" },
    ],
    stats: {
      polyCount: "12M Tris (Raytraced)",
      textureRes: "Linear Workflow",
      drawCalls: "V-Ray GPU"
    },
    postMortem: "Simulating structural fracturing required custom Voronoi shattering scripts. I optimized the collision geometry to handle over 10 million polygons in the final sequence."
  },
  {
    slug: "digital-human",
    title: "Digital Human",
    tech: "Substance / UE5",
    image: "/projects/human.png",
    description: "Hyper-realistic Metahuman portrait with topology line overlays.",
    wireframeImage: "/projects/human.png",
    pbrMaps: [
      { name: "Epidermis", src: "/projects/human.png" },
      { name: "Subdermis", src: "/projects/human.png" },
      { name: "Micro-Normal", src: "/projects/human.png" },
      { name: "Cavity", src: "/projects/human.png" },
    ],
    stats: {
      polyCount: "85k Tris (LOD0)",
      textureRes: "4K Skin Maps",
      drawCalls: "Metahuman Shaders"
    },
    postMortem: "Creating realistic skin textures involved multi-layered SSS maps and microscopic detail sculpting in ZBrush. The final result uses Metahuman Framework for real-time facial animation."
  },
  {
    slug: "kinetic-flow",
    title: "Kinetic Flow",
    tech: "AE / FumeFX",
    image: "/projects/kinetic.png",
    description: "Abstract gold liquid simulation with luxury rim lighting.",
    wireframeImage: "/projects/kinetic.png",
    pbrMaps: [
      { name: "Gold Albedo", src: "/projects/kinetic.png" },
      { name: "Reflection", src: "/projects/kinetic.png" },
      { name: "Viscosity Map", src: "/projects/kinetic.png" },
      { name: "Glossiness", src: "/projects/kinetic.png" },
    ],
    stats: {
      polyCount: "Fluid Sim",
      textureRes: "4K Prores",
      drawCalls: "AE Compositing"
    },
    postMortem: "The gold liquid effect was achieved by layering custom specular maps over a high-viscosity fluid simulation. I used rim lighting in the composite to accentuate the fluid dynamics."
  }
];
