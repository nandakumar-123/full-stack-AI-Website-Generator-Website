"use client";
import React, { useEffect, useState } from "react";
import { SwatchBook, Type, AlignLeft, Square, Layers } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  selectedEl: HTMLElement;
  clearSelection: () => void;
  onUpdate: () => void; // ✅ Callback to update code
};

const ElementSettingSection = ({ selectedEl, clearSelection, onUpdate }: Props) => {
  const [fontSize, setFontSize] = useState<string>(
    selectedEl?.style.fontSize || "16px"
  );
  const [textColor, setTextColor] = useState<string>(
    selectedEl?.style.color || "#000000"
  );
  const [textAlign, setTextAlign] = useState<string>(
    selectedEl?.style.textAlign || "left"
  );
  const [borderRadius, setBorderRadius] = useState<string>(
    selectedEl?.style.borderRadius || "0px"
  );
  const [padding, setPadding] = useState<string>(
    selectedEl?.style.padding || "0px"
  );
  const [margin, setMargin] = useState<string>(
    selectedEl?.style.margin || "0px"
  );
  const [customClass, setCustomClass] = useState<string>(
    selectedEl?.className || ""
  );

  // ✅ Sync styles when changed
  useEffect(() => {
    if (!selectedEl) return;
    selectedEl.style.fontSize = fontSize;
    selectedEl.style.color = textColor;
    selectedEl.style.textAlign = textAlign as any;
    selectedEl.style.borderRadius = borderRadius;
    selectedEl.style.padding = padding;
    selectedEl.style.margin = margin;
    // ✅ Use setAttribute to handle both HTML and SVG (cross-frame safe)
    selectedEl.setAttribute("class", customClass);

    // ✅ Notify parent to update code view
    onUpdate();
  }, [fontSize, textColor, textAlign, borderRadius, padding, margin, customClass]);

  return (
    <div className="w-full max-w-4xl mx-auto shadow p-6 rounded-xl overflow-auto bg-white flex flex-col">
      <h2 className="flex gap-2 items-center font-bold text-lg mb-4">
        <SwatchBook /> Element Settings
      </h2>

      {/* 🎯 Font Size */}
      <div className="mb-4">
        <label className="text-sm mb-1 block flex items-center gap-2">
          <Type className="w-4 h-4" /> Font Size
        </label>
        <Select
          onValueChange={(value) => setFontSize(value)}
          defaultValue={fontSize}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select font size" />
          </SelectTrigger>
          <SelectContent>
            {[...Array(40)].map((_, index) => {
              const size = `${index + 10}px`;
              return (
                <SelectItem key={index} value={size}>
                  {size}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {/* 🎨 Text Color */}
      <div className="mb-4">
        <label className="text-sm mb-1 block flex items-center gap-2">
          <SwatchBook className="w-4 h-4" /> Text Color
        </label>
        <div className="flex gap-3 items-center">
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            className="w-10 h-10 rounded-md cursor-pointer"
          />
          <Input
            type="text"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            placeholder="#000000"
          />
        </div>
      </div>

      {/* 🧭 Text Alignment */}
      <div className="mb-4">
        <label className="text-sm mb-1 block flex items-center gap-2">
          <AlignLeft className="w-4 h-4" /> Text Alignment
        </label>
        <Select
          onValueChange={(value) => setTextAlign(value)}
          defaultValue={textAlign}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select alignment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Left</SelectItem>
            <SelectItem value="center">Center</SelectItem>
            <SelectItem value="right">Right</SelectItem>
            <SelectItem value="justify">Justify</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 🟦 Border Radius */}
      <div className="mb-4">
        <label className="text-sm mb-1 block flex items-center gap-2">
          <Square className="w-4 h-4" /> Border Radius
        </label>
        <Input
          type="text"
          value={borderRadius}
          onChange={(e) => setBorderRadius(e.target.value)}
          placeholder="e.g. 5px or 50%"
        />
      </div>

      {/* 📦 Padding */}
      <div className="mb-4">
        <label className="text-sm mb-1 block">Padding</label>
        <Input
          type="text"
          value={padding}
          onChange={(e) => setPadding(e.target.value)}
          placeholder="e.g. 10px or 2rem"
        />
      </div>

      {/* 📐 Margin */}
      <div className="mb-4">
        <label className="text-sm mb-1 block">Margin</label>
        <Input
          type="text"
          value={margin}
          onChange={(e) => setMargin(e.target.value)}
          placeholder="e.g. 10px or 2rem"
        />
      </div>

      {/* 🧱 Custom Classes */}
      <div className="mb-4">
        <label className="text-sm mb-1 block flex items-center gap-2">
          <Layers className="w-4 h-4" /> Custom Tailwind / CSS Classes
        </label>
        <Input
          type="text"
          value={customClass}
          onChange={(e) => setCustomClass(e.target.value)}
          placeholder="Add Tailwind or CSS classes"
        />
      </div>

      {/* 🧹 Clear Selection */}
      <Button variant="outline" onClick={clearSelection} className="mt-4">
        Deselect Element
      </Button>
    </div>
  );
};

export default ElementSettingSection;
