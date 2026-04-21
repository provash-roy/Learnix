"use client";

import "@uploadthing/react/styles.css";
import { UploadDropzone } from "@/lib/uploadthing";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<string | null>(null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      {/* Show Image */}
      {image && (
        <Image
          src={image}
          alt="Uploaded image"
          width={300}
          height={200}
          className="rounded-lg object-cover"
        />
      )}

      {/* Upload Zone */}
      <UploadDropzone
        endpoint="imageUploader"
        className="bg-slate-800 ut-label:text-lg ut-allowed-content:ut-uploading:text-red-300"
        onClientUploadComplete={(res) => {
          console.log("Files: ", res);

          if (!res || res.length === 0) return;

          const url = res[0]?.ufsUrl;

          if (url) {
            setImage(url);
            alert("Upload Completed ✅");
          }
        }}
        onUploadError={(error: Error) => {
          console.error(error);
          alert(`ERROR! ${error.message}`);
        }}
      />
    </main>
  );
}
