"use client";
import { useEffect, useState, useRef } from 'react';
import { FilesetResolver, ImageSegmenter, FaceDetector, FaceLandmarker } from '@mediapipe/tasks-vision';

export const useMotionAI = () => {
    const [isLoading, setIsLoading] = useState(true);
    const imageSegmenterRef = useRef<ImageSegmenter | null>(null);
    const faceDetectorRef = useRef<FaceDetector | null>(null);
    const faceLandmarkerRef = useRef<FaceLandmarker | null>(null);

    useEffect(() => {
        const loadModels = async () => {
            try {
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
                );

                // 1. Image Segmenter (Green Screen)
                imageSegmenterRef.current = await ImageSegmenter.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: "https://storage.googleapis.com/mediapipe-assets/selfie_segmentation.tflite",
                        delegate: "CPU"
                    },
                    runningMode: "VIDEO",
                    outputCategoryMask: true,
                    outputConfidenceMasks: false
                });

                // 2. Face Detector (Smart Reframe)
                faceDetectorRef.current = await FaceDetector.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
                        delegate: "CPU"
                    },
                    runningMode: "VIDEO"
                });

                // 3. Face Landmarker (HUD)
                faceLandmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
                        delegate: "CPU"
                    },
                    runningMode: "VIDEO",
                    numFaces: 1
                });

                setIsLoading(false);
                console.log("MotionCraft AI Models Loaded");
            } catch (error) {
                console.error("Failed to load MotionAI models:", error);
                setIsLoading(false);
            }
        };

        loadModels();
    }, []);

    return {
        isLoading,
        imageSegmenter: imageSegmenterRef.current,
        faceDetector: faceDetectorRef.current,
        faceLandmarker: faceLandmarkerRef.current
    };
};
