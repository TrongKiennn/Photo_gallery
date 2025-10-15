export const fetchPhotos = async (page = 1, limit = 12, signal) => {
  const res = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=${limit}`,
    { signal }
  );
  if (!res.ok) throw new Error("Failed to fetch photos");
  return res.json();
};

export const fetchPhotoById = async (id, signal) => {
  const res = await fetch(`https://picsum.photos/id/${id}/info`, { signal });
  if (!res.ok) throw new Error("Failed to fetch photo details");
  return res.json();
};
