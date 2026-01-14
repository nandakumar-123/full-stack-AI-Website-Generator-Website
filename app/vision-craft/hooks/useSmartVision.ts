import { useState, useEffect, useCallback } from 'react';
import type * as faceapi from '@vladmandic/face-api';
import { removeBackground, Config } from '@imgly/background-removal';

export interface SmartVisionState {
    isModelLoading: boolean;
    isProcessing: boolean;
    faceDetected: boolean;
    faces: faceapi.FaceDetection[];
    landmarks: faceapi.FaceLandmarks68[];
    expressions: faceapi.FaceExpressions[];
    error: string | null;
}

export const useSmartVision = () => {
    const [state, setState] = useState<SmartVisionState>({
        isModelLoading: false,
        isProcessing: false,
        faceDetected: false,
        faces: [],
        landmarks: [],
        expressions: [],
        error: null
    });

    const [modelsLoaded, setModelsLoaded] = useState(false);

    // Initialize Models
    const loadModels = useCallback(async () => {
        if (modelsLoaded) return;

        setState(prev => ({ ...prev, isModelLoading: true, error: null }));
        try {
            // Dynamic import to avoid SSR issues
            const faceapi = await import('@vladmandic/face-api');
            console.log("FaceAPI loaded dynamically");

            // Load from a public CDN to avoid needing local files
            const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';

            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
                faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
            ]);

            setModelsLoaded(true);
            setState(prev => ({ ...prev, isModelLoading: false }));
        } catch (err) {
            console.error("Failed to load face-api models", err);
            setState(prev => ({
                ...prev,
                isModelLoading: false,
                error: "Failed to load AI models. Please check your internet connection."
            }));
        }
    }, [modelsLoaded]);

    const detectFaces = useCallback(async (imageElement: HTMLImageElement) => {
        if (!modelsLoaded) {
            await loadModels();
        }

        setState(prev => ({ ...prev, isProcessing: true }));
        try {
            // Dynamic import for detection usage
            const faceapi = await import('@vladmandic/face-api');

            // Using Tiny Face Detector for speed
            const detections = await faceapi.detectAllFaces(
                imageElement,
                new faceapi.TinyFaceDetectorOptions()
            ).withFaceLandmarks().withFaceExpressions();

            setState(prev => ({
                ...prev,
                isProcessing: false,
                faceDetected: detections.length > 0,
                faces: detections.map(d => d.detection),
                landmarks: detections.map(d => d.landmarks),
                expressions: detections.map(d => d.expressions)
            }));

            return detections;
        } catch (err) {
            console.error("Face detection failed", err);
            setState(prev => ({ ...prev, isProcessing: false, error: "Face detection failed." }));
            return [];
        }
    }, [modelsLoaded, loadModels]);

    const performBackgroundRemoval = useCallback(async (imageSrc: string) => {
        setState(prev => ({ ...prev, isProcessing: true }));
        try {
            // Fallback to static import usage (which usually works in Next.js if types are ignored)
            const config: Config = {
                progress: (key, current, total) => {
                    // console.log(`Downloading ${key}: ${current} of ${total}`);
                }
            };
            // @ts-ignore
            const blob = await removeBackground(imageSrc, config);
            const url = URL.createObjectURL(blob);

            setState(prev => ({ ...prev, isProcessing: false }));
            return url;
        } catch (err) {
            console.error("Background removal failed", err);
            setState(prev => ({ ...prev, isProcessing: false, error: "Background removal failed." }));
            return null;
        }
    }, []);

    return {
        ...state,
        loadModels,
        detectFaces,
        performBackgroundRemoval
    };
};
