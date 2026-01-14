"use client";
import React, { useContext, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUp, HomeIcon, ImagePlus, Key, LayoutDashboard, Sparkles, User, Loader2Icon, Mic, Video, Wand2 } from "lucide-react";
import { SignInButton, useUser } from "@clerk/nextjs";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { UserDetailContext } from "@/context/UserDetailContext";
import SiteRating from "./SiteRating";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import BeforeAfterSlider from "./BeforeAfterSlider";

const suggestions = [
  {
    label: "Dashboard",
    prompt: "Create an analytics dashboard to track customers and revenue data for a SaaS.",
    icon: LayoutDashboard,
  },
  {
    label: "Pro Video Editor",
    prompt: "A video editing tool with glitch effects and social media filters.",
    icon: Video,
  },
  {
    label: "Landing Page",
    prompt: "Create a modern header and centered hero section for a productivity SaaS.",
    icon: HomeIcon,
  },
  {
    label: "User Profile",
    prompt: "Create a modern user profile card component for a social media website.",
    icon: User,
  },
];

function Hero({ lookup }: { lookup?: boolean }) {
  const [showInput, setShowInput] = useState(lookup || false);
  const [userInput, setUserInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // GSAP Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Safely get context
  const context = useContext(UserDetailContext);
  const [userDetail, setUserDetail] = context || [{}, () => { }];

  const hasUnlimitedAccess = userDetail?.plan === "unlimited";

  // GSAP Animations
  useGSAP(() => {
    if (!showInput && !lookup) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(headlineRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1 }
      )
        .fromTo(subtextRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(imageRef.current,
          { scale: 0.9, opacity: 0, rotationY: 10 },
          { scale: 1, opacity: 1, rotationY: 0, duration: 1.2, ease: "elastic.out(1, 0.75)" },
          "-=0.8"
        );
    }
  }, { scope: containerRef, dependencies: [showInput] });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setUserInput((prev) => prev ? `${prev} ${transcript}` : transcript);
      };

      recognition.start();
    } else {
      toast.error("Browser does not support Speech Recognition");
    }
  };

  // Check for prompt in URL
  React.useEffect(() => {
    const prompt = searchParams.get('prompt');
    const auto = searchParams.get('auto');

    if (prompt) {
      setUserInput(prompt);
      setShowInput(true);
      if (auto === 'true') {
        CreateNewProject(prompt);
      }
    }
  }, [searchParams]);

  const CreateNewProject = async (eOrPrompt?: React.MouseEvent<HTMLButtonElement> | string) => {
    const customPrompt = typeof eOrPrompt === 'string' ? eOrPrompt : userInput;

    if (!hasUnlimitedAccess && (userDetail?.Credits ?? 0) <= 0) {
      toast.error("You have no credits left. Please upgrade your plan.");
      return;
    }

    setLoading(true);
    const projectId = uuidv4();
    const frameId = uuidv4();

    const messages = [
      {
        role: "user",
        content: customPrompt,
        images: selectedFile ? [selectedFile] : []
      }
    ];

    try {
      const result = await axios.post("/api/project", {
        projectId,
        frameId,
        messages,
        credits: userDetail?.Credits,
      });

      console.log("✅ Project Created:", result.data);
      toast.success("Project created successfully!");
      router.push(`/playground/${projectId}?frameId=${frameId}`);

      setUserDetail((prev: any) => ({
        ...prev,
        Credits: (prev?.Credits ?? 0) - 1,
      }));
    } catch (e) {
      toast.error("Internal Server Error");
      console.error("❌ Project Creation Failed:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="relative isolate overflow-hidden bg-white min-h-[85vh] flex flex-col justify-center">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div
          className="absolute inset-0 h-[150vh] w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-40"
        />
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] animate-pulse mix-blend-multiply"
          style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}
        />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[100px] mix-blend-multiply animate-blob"
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-400/30 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-300/20 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-4000"
        />
      </div>

      {!showInput && !lookup ? (
        /* ---------------- MARKETING HERO STATE ---------------- */
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-32 items-center">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8 z-10">
            <div className="mt-24 sm:mt-32 lg:mt-16">
              <div className="inline-flex space-x-6">
                <span className="rounded-full bg-blue-600/10 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> MotionCraft V2.0
                </span>
              </div>
            </div>

            <h1 ref={headlineRef} className="mt-10 text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl leading-tight">
              Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-500 animate-aurora from-10% to-90% bg-[length:200%_auto]">Cinematic Videos</span> & <br /> Websites with AI
            </h1>

            <p ref={subtextRef} className="mt-6 text-lg leading-8 text-gray-600">
              The all-in-one creative suite. Build professional websites in seconds and edit stunning videos with our new MotionCraft editor. No coding required.
            </p>

            <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link href="/workspace">
                <Button
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 h-14 text-lg shadow-xl shadow-gray-900/10 transition-all hover:scale-105"
                >
                  <LayoutDashboard className="mr-2 h-5 w-5" /> Generate Website
                </Button>
              </Link>

              <Link href="/motion-craft">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full px-8 h-14 text-lg shadow-xl shadow-pink-500/20 transition-all hover:scale-105"
                >
                  <Video className="mr-2 h-5 w-5" /> Launch Motion Editor
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex justify-start">
              <SiteRating />
            </div>

          </div>

          {/* Hero Visual with 3D Tilt */}
          <div
            ref={imageRef}
            className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32 relative perspective-1000 w-full lg:w-[48rem]"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const xc = rect.width / 2;
              const yc = rect.height / 2;
              const dx = x - xc;
              const dy = y - yc;

              e.currentTarget.style.transform = `rotateY(${dx / 50}deg) rotateX(${-dy / 50}deg)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `rotateY(0deg) rotateX(0deg)`;
            }}
            style={{ transition: "transform 0.1s ease-out" }}
          >
            <div className="w-full relative group transform-style-3d">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-pink-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500 translate-z-negative"></div>

              <div className="relative -m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 bg-white/80 backdrop-blur-md shadow-2xl translate-z-0">
                <div className="rounded-lg overflow-hidden relative aspect-video bg-black/5 border border-gray-200">
                  <BeforeAfterSlider
                    beforeImage="https://images.unsplash.com/photo-1478720568477-152d9b164e63?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3"
                    afterImage="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3"
                    beforeLabel="Raw Footage"
                    afterLabel="Color Graded"
                  />

                  {/* Floating Badges with Depth */}
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce-slow pointer-events-none sticky transform translate-z-10 shadow-xl">
                    <Wand2 className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-bold text-gray-800">AI Color Grading</span>
                  </div>

                  <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce-slow animation-delay-1000 pointer-events-none sticky transform translate-z-20 shadow-xl">
                    <Sparkles className="w-4 h-4 text-pink-600" />
                    <span className="text-xs font-bold text-gray-800">Cinematic Effects</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob translate-z-negative"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000 translate-z-negative"></div>
          </div>
        </div>
      ) : (
        /* ---------------- BUILDER INPUT STATE (RESTORED) ---------------- */
        <div className="flex flex-col items-center justify-center w-full px-4 animate-fade-in-up py-20">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-8 self-start md:self-center md:absolute md:top-24 md:left-12 flex gap-2 text-gray-500 hover:text-gray-900"
            >
              <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
            </Button>
          </Link>

          <h2 className="font-bold text-5xl md:text-6xl text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-purple-600 to-pink-600 mb-4">
            What do you want to build?
          </h2>
          <p className="mt-2 text-xl text-gray-500 text-center max-w-2xl">
            Describe your ideal website, dashboard, or component. Our AI handles the code.
          </p>

          {/* Input Box */}
          <div className="w-full max-w-2xl p-2 bg-white border border-gray-200 shadow-xl mt-8 rounded-2xl relative group focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-0 group-focus-within:opacity-20 transition duration-500 blur"></div>

            <div className="relative bg-white rounded-xl p-4">
              {selectedFile && (
                <div className="mb-4 relative w-24 h-24">
                  <img src={selectedFile} alt="Selected" className="w-full h-full object-cover rounded-lg border border-gray-200" />
                  <button
                    onClick={removeSelectedFile}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-sm hover:bg-red-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                  </button>
                </div>
              )}
              <textarea
                placeholder="Ex: A portfolio website for a photographer with a dark theme and masonry gallery..."
                value={userInput}
                onChange={(event) => setUserInput(event.target.value)}
                className="w-full h-32 text-lg focus:outline-none focus:ring-0 resize-none placeholder:text-gray-300"
              />
              <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-50">
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    className="text-gray-400 hover:text-blue-600"
                    onClick={triggerFileInput}
                  >
                    <ImagePlus className="w-5 h-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    className={`text-gray-400 hover:text-red-500 ${isListening ? 'text-red-500 animate-pulse' : ''}`}
                    onClick={startListening}
                  >
                    <Mic className="w-5 h-5" />
                  </Button>
                </div>

                {!isLoaded || !user ? (
                  isLoaded && (
                    <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
                      <Button disabled={!userInput} className="rounded-full bg-blue-600 hover:bg-blue-700 px-6">
                        Generate <ArrowUp className="ml-2 w-4 h-4" />
                      </Button>
                    </SignInButton>
                  )
                ) : (
                  <Button
                    disabled={!userInput || loading}
                    onClick={CreateNewProject}
                    className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all px-8"
                  >
                    {loading ? (
                      <><Loader2Icon className="animate-spin mr-2" /> Generating...</>
                    ) : (
                      <>Generate <ArrowUp className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-4xl">
            {suggestions.map((suggestion, index) => {
              const Icon = suggestion.icon;
              return (
                <button
                  key={index}
                  onClick={() => setUserInput(suggestion.prompt)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm"
                >
                  <Icon size={16} />
                  {suggestion.label}
                </button>
              );
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/image-generator" className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="p-1.5 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                <Sparkles className="w-5 h-5 text-yellow-300" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-medium">Need Assets?</p>
                <p className="text-sm font-bold">Generate AI Images</p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all ml-2" />
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}

export default Hero;
