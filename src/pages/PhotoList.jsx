import React, { useEffect, useRef, useState, useCallback } from "react";
import { fetchPhotos } from "../api/picsum";
import PhotoCard from "../components/PhotoCard";
import Loader from "../components/Loader";

const LIMIT = 12;

export default function PhotosList() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const sentinelRef = useRef();

  const loadPhotos = useCallback(async (pageToLoad) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPhotos(pageToLoad, LIMIT);
      if (data.length === 0) setHasMore(false);
      setPhotos((prev) => [...prev, ...data]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPhotos(page);
  }, [page, loadPhotos]);

  useEffect(() => {
    if (!hasMore || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setPage((prev) => prev + 1);
      },
      { rootMargin: "200px" }
    );
    const sentinel = sentinelRef.current;
    if (sentinel) observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loading, hasMore]);

  return (
    <main className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Photo Gallery</h1>

      {error && (
        <div className="text-red-500 text-center py-4">Error: {error}</div>
      )}

      <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </section>

      {loading && <Loader />}

      {!hasMore && (
        <div className="text-center py-6 text-gray-500">— No more photos —</div>
      )}

      <div ref={sentinelRef} className="h-2" />
    </main>
  );
}
