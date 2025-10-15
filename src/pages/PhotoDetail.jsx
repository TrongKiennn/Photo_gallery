import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchPhotoById } from "../api/picsum";

const PhotoDetail = () => {
  const { id } = useParams();

  const [photo, setPhoto] = useState(null);
  const [loading, setLoaading] = useState(true);

  

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const photo = await fetchPhotoById(id, controller.signal);
        console.log(photo);
        setPhoto(photo);
      } catch (err) {
        console.log(err);
      } finally {
        setLoaading(false);
      }
    };

    load();
  }, [id]);

  if (loading) return <Loader></Loader>;
  if (!photo) return <div className="text-center p-6">No photo found</div>;

  return (
    <main className="max-w-5xl mx-auto p-4">
      <Link
        to="/photos"
        className="text-blue-600 hover:underline mb-4 text-sm inline-block"
      >
        Back to gallery
      </Link>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full md:w-2/3 rounded-lg shadow-md"
        />
        <div className="flex-1 bg-white rounded-lg p-4 shadow">
          <h2 className="text-xl font-semibold mb-2">{photo.author}</h2>
          <p>
            <span className="font-medium">Title:</span>{" "}
            {photo.author || "Untitled"}
          </p>
          <p className="mt-2">
            <span className="font-medium">Description:</span> No description
            available.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Dimensions: {photo.width} × {photo.height}
          </p>
        </div>
      </div>
    </main>
  );
};

export default PhotoDetail;
